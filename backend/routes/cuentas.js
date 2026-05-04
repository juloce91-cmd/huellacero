// Rutas para gestionar las cuentas online del usuario.

const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requiereAuth);

router.get('/', async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT c.id_cuenta, c.id_servicio, s.nombre AS servicio, s.categoria,
              c.nombre_usuario, c.fecha_alta, c.activa
       FROM cuentas_online c
       JOIN servicios_online s ON s.id_servicio = c.id_servicio
       WHERE c.id_usuario = ?
       ORDER BY c.fecha_alta DESC`,
      [req.session.usuario.id]
    );
    res.json(filas);
  } catch (err) { next(err); }
});

router.post('/',
  body('id_servicio').isInt({ min: 1 }).withMessage('Servicio invalido'),
  body('nombre_usuario').trim().isLength({ min: 1, max: 150 }).withMessage('Nombre de usuario obligatorio'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const { id_servicio, nombre_usuario } = req.body;
      const id_usuario = req.session.usuario.id;

      // Comprobar que el servicio existe
      const [serv] = await db.query(
        'SELECT id_servicio FROM servicios_online WHERE id_servicio = ?',
        [id_servicio]
      );
      if (serv.length === 0) return res.status(404).json({ error: 'El servicio no existe' });

      const [r] = await db.query(
        `INSERT INTO cuentas_online (id_usuario, id_servicio, nombre_usuario, activa)
         VALUES (?, ?, ?, TRUE)`,
        [id_usuario, id_servicio, nombre_usuario]
      );
      res.status(201).json({ id_cuenta: r.insertId });
    } catch (err) { next(err); }
  }
);

router.put('/:id',
  param('id').isInt({ min: 1 }),
  body('nombre_usuario').optional().trim().isLength({ min: 1, max: 150 }),
  body('activa').optional().isBoolean(),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id = parseInt(req.params.id, 10);
      // Comprobar propiedad
      const [filas] = await db.query(
        'SELECT id_cuenta FROM cuentas_online WHERE id_cuenta = ? AND id_usuario = ?',
        [id, req.session.usuario.id]
      );
      if (filas.length === 0) return res.status(404).json({ error: 'Cuenta no encontrada' });

      const cambios = [];
      const valores = [];
      if (req.body.nombre_usuario !== undefined) {
        cambios.push('nombre_usuario = ?');
        valores.push(req.body.nombre_usuario);
      }
      if (req.body.activa !== undefined) {
        cambios.push('activa = ?');
        valores.push(req.body.activa ? 1 : 0);
      }
      if (cambios.length === 0) return res.json({ ok: true });

      valores.push(id);
      await db.query(
        `UPDATE cuentas_online SET ${cambios.join(', ')} WHERE id_cuenta = ?`,
        valores
      );
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [r] = await db.query(
      'DELETE FROM cuentas_online WHERE id_cuenta = ? AND id_usuario = ?',
      [id, req.session.usuario.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Cuenta no encontrada' });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
