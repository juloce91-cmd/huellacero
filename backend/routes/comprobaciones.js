// Comprobaciones de brechas de seguridad.
//
// Como la API de HaveIBeenPwned requiere una clave de pago, simulamos la
// detección contra la tabla local "brechas_conocidas": para cada brecha del
// catálogo, decidimos de forma determinista (en función del email y el id de
// brecha) si afecta a ese correo. Así una misma comprobación sobre un correo
// siempre devuelve el mismo resultado, lo que facilita las pruebas.

const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth, requiereRol } = require('../middleware/auth');
const { brechaAfectaCorreo, calcularGravedad, tareasParaResultado } = require('../utils');

const router = express.Router();
router.use(requiereAuth);

router.get('/', async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT c.id_comprobacion, c.id_correo, cu.email AS correo, c.fecha, c.estado, c.fuente,
              (SELECT COUNT(*) FROM resultados_comprobacion rc WHERE rc.id_comprobacion = c.id_comprobacion) AS num_brechas
       FROM comprobaciones c
       JOIN correos_usuario cu ON cu.id_correo = c.id_correo
       WHERE cu.id_usuario = ?
       ORDER BY c.fecha DESC`,
      [req.session.usuario.id]
    );
    res.json(filas);
  } catch (err) { next(err); }
});

router.get('/admin', requiereRol('admin', 'gestor'), async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT c.id_comprobacion, c.id_correo, cu.email AS correo, u.id_usuario, u.nombre AS usuario,
              c.fecha, c.estado,
              (SELECT COUNT(*) FROM resultados_comprobacion rc WHERE rc.id_comprobacion = c.id_comprobacion) AS num_brechas
       FROM comprobaciones c
       JOIN correos_usuario cu ON cu.id_correo = c.id_correo
       JOIN usuarios u ON u.id_usuario = cu.id_usuario
       ORDER BY c.fecha DESC
       LIMIT 200`
    );
    res.json(filas);
  } catch (err) { next(err); }
});

router.get('/:id',
  param('id').isInt({ min: 1 }),
  async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [comp] = await db.query(
        `SELECT c.id_comprobacion, c.id_correo, c.fecha, c.estado, c.fuente,
                cu.email AS correo, cu.id_usuario
         FROM comprobaciones c
         JOIN correos_usuario cu ON cu.id_correo = c.id_correo
         WHERE c.id_comprobacion = ?`,
        [id]
      );
      if (comp.length === 0) return res.status(404).json({ error: 'Comprobación no encontrada' });

      // Solo el dueño o gestor/admin pueden verla
      const rol = req.session.usuario.rol;
      const esGestor = rol === 'admin' || rol === 'gestor';
      if (comp[0].id_usuario !== req.session.usuario.id && !esGestor) {
        return res.status(403).json({ error: 'No tienes permisos para ver esta comprobación' });
      }

      const [resultados] = await db.query(
        `SELECT r.id_resultado, r.gravedad, r.datos_expuestos,
                b.id_brecha, b.nombre AS brecha, b.fecha_brecha, b.registros_afectados, b.descripcion
         FROM resultados_comprobacion r
         JOIN brechas_conocidas b ON b.id_brecha = r.id_brecha
         WHERE r.id_comprobacion = ?
         ORDER BY FIELD(r.gravedad, 'critica', 'alta', 'media', 'baja')`,
        [id]
      );

      res.json({ ...comp[0], resultados });
    } catch (err) { next(err); }
  }
);

router.post('/',
  body('id_correo').isInt({ min: 1 }).withMessage('id_correo es obligatorio'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id_correo = parseInt(req.body.id_correo, 10);
      const id_usuario = req.session.usuario.id;

      // Verificar que el correo pertenece al usuario
      const [filas] = await db.query(
        'SELECT id_correo, email FROM correos_usuario WHERE id_correo = ? AND id_usuario = ?',
        [id_correo, id_usuario]
      );
      if (filas.length === 0) return res.status(404).json({ error: 'Correo no encontrado' });
      const correo = filas[0];

      // Crear el registro de comprobación (estado inicial: en_proceso)
      const [r] = await db.query(
        `INSERT INTO comprobaciones (id_correo, estado, fuente)
         VALUES (?, 'en_proceso', 'Base de datos local de brechas')`,
        [id_correo]
      );
      const id_comprobacion = r.insertId;

      // Cargar todas las brechas y filtrar las que afectan a este correo
      const [brechas] = await db.query('SELECT * FROM brechas_conocidas');
      const afectan = brechas.filter(b => brechaAfectaCorreo(correo.email, b.id_brecha));

      // Insertar los resultados y generar las tareas asociadas
      const resultadosCreados = [];
      let tareasCreadas = 0;
      for (const b of afectan) {
        const gravedad = calcularGravedad(b.datos_filtrados);
        const [rr] = await db.query(
          `INSERT INTO resultados_comprobacion (id_comprobacion, id_brecha, datos_expuestos, gravedad)
           VALUES (?, ?, ?, ?)`,
          [id_comprobacion, b.id_brecha, b.datos_filtrados, gravedad]
        );
        const id_resultado = rr.insertId;
        resultadosCreados.push({
          id_resultado,
          id_brecha: b.id_brecha,
          brecha: b.nombre,
          gravedad,
          datos_expuestos: b.datos_filtrados
        });

        // Generar las tareas correspondientes
        for (const [tipo, descripcion, prioridad] of tareasParaResultado(gravedad, correo.email, b.nombre)) {
          await db.query(
            `INSERT INTO tareas_usuario (id_usuario, id_resultado, tipo, descripcion, estado, prioridad)
             VALUES (?, ?, ?, ?, 'pendiente', ?)`,
            [id_usuario, id_resultado, tipo, descripcion, prioridad]
          );
          tareasCreadas++;
        }
      }

      // Marcar la comprobación como completada
      await db.query(
        `UPDATE comprobaciones SET estado = 'completada' WHERE id_comprobacion = ?`,
        [id_comprobacion]
      );

      res.status(201).json({
        id_comprobacion,
        correo: correo.email,
        num_brechas: resultadosCreados.length,
        num_tareas_generadas: tareasCreadas,
        resultados: resultadosCreados
      });
    } catch (err) { next(err); }
  }
);

module.exports = router;
