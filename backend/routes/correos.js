// Rutas para gestionar los correos electrónicos que el usuario quiere monitorizar.

const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requiereAuth);

router.get('/', async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT id_correo, email, verificado, fecha_alta
       FROM correos_usuario
       WHERE id_usuario = ?
       ORDER BY fecha_alta DESC`,
      [req.session.usuario.id]
    );
    res.json(filas);
  } catch (err) { next(err); }
});

router.post('/',
  body('email')
    .trim()
    .toLowerCase()
    .isEmail().withMessage('El email no tiene un formato válido')
    .isLength({ max: 255 }).withMessage('El email es demasiado largo'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const { email } = req.body;
      const id_usuario = req.session.usuario.id;

      // No permitir duplicados para el mismo usuario
      const [existe] = await db.query(
        'SELECT id_correo FROM correos_usuario WHERE id_usuario = ? AND email = ?',
        [id_usuario, email]
      );
      if (existe.length > 0) return res.status(409).json({ error: 'Ya tienes ese email registrado' });

      const [r] = await db.query(
        `INSERT INTO correos_usuario (id_usuario, email, verificado) VALUES (?, ?, FALSE)`,
        [id_usuario, email]
      );
      res.status(201).json({ id_correo: r.insertId, email, verificado: false });
    } catch (err) { next(err); }
  }
);

router.delete('/:id',
  param('id').isInt({ min: 1 }),
  async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [r] = await db.query(
        'DELETE FROM correos_usuario WHERE id_correo = ? AND id_usuario = ?',
        [id, req.session.usuario.id]
      );
      if (r.affectedRows === 0) return res.status(404).json({ error: 'Correo no encontrado' });
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

module.exports = router;
