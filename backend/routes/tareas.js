// Rutas para gestionar las tareas de seguridad del usuario.

const express = require('express');
const { body, param, query, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requiereAuth);

router.get('/',
  query('estado').optional().isIn(['pendiente', 'en_progreso', 'completada']),
  query('prioridad').optional().isIn(['baja', 'media', 'alta']),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const filtros = ['t.id_usuario = ?'];
      const valores = [req.session.usuario.id];
      if (req.query.estado) {
        filtros.push('t.estado = ?');
        valores.push(req.query.estado);
      }
      if (req.query.prioridad) {
        filtros.push('t.prioridad = ?');
        valores.push(req.query.prioridad);
      }

      const [filas] = await db.query(
        `SELECT t.id_tarea, t.id_resultado, t.tipo, t.descripcion, t.estado, t.prioridad,
                t.fecha_creacion, t.fecha_completada,
                b.nombre AS brecha
         FROM tareas_usuario t
         LEFT JOIN resultados_comprobacion r ON r.id_resultado = t.id_resultado
         LEFT JOIN brechas_conocidas b ON b.id_brecha = r.id_brecha
         WHERE ${filtros.join(' AND ')}
         ORDER BY FIELD(t.estado, 'pendiente', 'en_progreso', 'completada'),
                  FIELD(t.prioridad, 'alta', 'media', 'baja'),
                  t.fecha_creacion DESC`,
        valores
      );
      res.json(filas);
    } catch (err) { next(err); }
  }
);

router.put('/:id',
  param('id').isInt({ min: 1 }),
  body('estado').isIn(['pendiente', 'en_progreso', 'completada']).withMessage('Estado no válido'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id = parseInt(req.params.id, 10);
      const { estado } = req.body;

      const [filas] = await db.query(
        'SELECT estado FROM tareas_usuario WHERE id_tarea = ? AND id_usuario = ?',
        [id, req.session.usuario.id]
      );
      if (filas.length === 0) return res.status(404).json({ error: 'Tarea no encontrada' });
      // No permitir marcar como completada algo que ya lo esta (excepcion del CU11)
      if (filas[0].estado === 'completada' && estado === 'completada') {
        return res.status(400).json({ error: 'La tarea ya esta completada' });
      }

      const fechaCompletada = estado === 'completada' ? new Date() : null;
      await db.query(
        'UPDATE tareas_usuario SET estado = ?, fecha_completada = ? WHERE id_tarea = ?',
        [estado, fechaCompletada, id]
      );
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

module.exports = router;
