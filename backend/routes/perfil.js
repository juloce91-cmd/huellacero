const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requiereAuth);

router.get('/', async (req, res, next) => {
  try {
    const [filas] = await db.query(
      `SELECT id_usuario, nombre, email, rol, fecha_registro, ultimo_acceso
       FROM usuarios WHERE id_usuario = ?`,
      [req.session.usuario.id]
    );
    if (filas.length === 0) return res.status(404).json({ error: 'No encontrado' });
    res.json(filas[0]);
  } catch (err) { next(err); }
});

router.put('/',
  body('nombre').trim().isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('email').trim().toLowerCase().isEmail().withMessage('Email no válido'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const { nombre, email } = req.body;
      const id = req.session.usuario.id;

      // Comprobar que el email no este usado por otro usuario
      const [existe] = await db.query(
        'SELECT id_usuario FROM usuarios WHERE email = ? AND id_usuario != ?',
        [email, id]
      );
      if (existe.length > 0) return res.status(409).json({ error: 'Ese email ya esta en uso' });

      await db.query(
        'UPDATE usuarios SET nombre = ?, email = ? WHERE id_usuario = ?',
        [nombre, email, id]
      );

      // Actualizar también la sesión
      req.session.usuario.nombre = nombre;
      req.session.usuario.email = email;

      res.json({ ok: true, usuario: req.session.usuario });
    } catch (err) { next(err); }
  }
);

router.put('/password',
  body('passwordActual').isLength({ min: 1 }).withMessage('La contraseña actual es obligatoria'),
  body('passwordNueva')
    .isLength({ min: 8, max: 128 }).withMessage('La nueva contraseña debe tener entre 8 y 128 caracteres')
    .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una mayuscula')
    .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una minuscula')
    .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número')
    .matches(/[^A-Za-z0-9]/).withMessage('La contraseña debe contener al menos un caracter especial'),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id = req.session.usuario.id;
      const [filas] = await db.query('SELECT password_hash FROM usuarios WHERE id_usuario = ?', [id]);
      if (filas.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });

      const ok = await bcrypt.compare(req.body.passwordActual, filas[0].password_hash);
      if (!ok) return res.status(401).json({ error: 'La contraseña actual no es correcta' });

      const nuevoHash = await bcrypt.hash(req.body.passwordNueva, 10);
      await db.query('UPDATE usuarios SET password_hash = ? WHERE id_usuario = ?', [nuevoHash, id]);
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

router.delete('/', async (req, res, next) => {
  try {
    const id = req.session.usuario.id;
    await db.query('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
    req.session.destroy(() => {
      res.clearCookie('huellacero.sid');
      res.json({ ok: true });
    });
  } catch (err) { next(err); }
});

module.exports = router;
