// Endpoints de administración: gestión de usuarios y estadisticas globales.

const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereRol } = require('../middleware/auth');

const router = express.Router();

router.get('/usuarios', requiereRol('admin'), async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT id_usuario, nombre, email, rol, activo, fecha_registro, ultimo_acceso
       FROM usuarios
       ORDER BY fecha_registro DESC`
    );
    res.json(filas);
  } catch (err) { next(err); }
});

router.put('/usuarios/:id', requiereRol('admin'),
  param('id').isInt({ min: 1 }),
  body('rol').optional().isIn(['usuario', 'gestor', 'admin']),
  body('activo').optional().isBoolean(),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id = parseInt(req.params.id, 10);

      // Pequeñas defensas para no quedarnos sin admin: no se puede cambiar el rol
      // ni desactivar la propia cuenta del admin que esta operando.
      if (id === req.session.usuario.id) {
        if (req.body.rol && req.body.rol !== 'admin') {
          return res.status(400).json({ error: 'No puedes cambiar tu propio rol de admin' });
        }
        if (req.body.activo === false) {
          return res.status(400).json({ error: 'No puedes desactivar tu propia cuenta' });
        }
      }

      const cambios = [];
      const valores = [];
      if (req.body.rol !== undefined) { cambios.push('rol = ?'); valores.push(req.body.rol); }
      if (req.body.activo !== undefined) { cambios.push('activo = ?'); valores.push(req.body.activo ? 1 : 0); }
      if (cambios.length === 0) return res.json({ ok: true });

      valores.push(id);
      const [r] = await db.query(
        `UPDATE usuarios SET ${cambios.join(', ')} WHERE id_usuario = ?`,
        valores
      );
      if (r.affectedRows === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

router.get('/estadisticas', requiereRol('admin', 'gestor'), async (req, res, next) => {
  try {
    const [[basicas]] = await db.query(
      `SELECT
         (SELECT COUNT(*) FROM usuarios) AS total_usuarios,
         (SELECT COUNT(*) FROM usuarios WHERE activo = TRUE) AS usuarios_activos,
         (SELECT COUNT(*) FROM correos_usuario) AS total_correos,
         (SELECT COUNT(*) FROM cuentas_online) AS total_cuentas,
         (SELECT COUNT(*) FROM comprobaciones) AS total_comprobaciones,
         (SELECT COUNT(*) FROM brechas_conocidas) AS total_brechas,
         (SELECT COUNT(*) FROM tareas_usuario) AS total_tareas,
         (SELECT COUNT(*) FROM tareas_usuario WHERE estado = 'completada') AS tareas_completadas`
    );

    const [usuariosPorRol] = await db.query(
      `SELECT rol, COUNT(*) AS n FROM usuarios GROUP BY rol`
    );

    const [topBrechas] = await db.query(
      `SELECT b.nombre, COUNT(*) AS apariciones
       FROM resultados_comprobacion r
       JOIN brechas_conocidas b ON b.id_brecha = r.id_brecha
       GROUP BY b.id_brecha, b.nombre
       ORDER BY apariciones DESC
       LIMIT 5`
    );

    const [registrosPorMes] = await db.query(
      `SELECT DATE_FORMAT(fecha_registro, '%Y-%m') AS mes, COUNT(*) AS n
       FROM usuarios
       GROUP BY mes
       ORDER BY mes DESC
       LIMIT 12`
    );

    res.json({
      ...basicas,
      usuarios_por_rol: usuariosPorRol,
      top_brechas: topBrechas,
      registros_por_mes: registrosPorMes
    });
  } catch (err) { next(err); }
});

module.exports = router;
