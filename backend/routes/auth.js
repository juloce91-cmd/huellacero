const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');

const db = require('../db');

const router = express.Router();

const reglasRegistro = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('email')
    .trim()
    .toLowerCase()
    .isEmail().withMessage('El email no tiene un formato válido')
    .isLength({ max: 255 }).withMessage('El email es demasiado largo'),
  body('password')
    .isLength({ min: 8, max: 128 }).withMessage('La contraseña debe tener entre 8 y 128 caracteres')
    .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una mayúscula')
    .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una minúscula')
    .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número')
    .matches(/[^A-Za-z0-9]/).withMessage('La contraseña debe contener al menos un carácter especial')
];

const reglasLogin = [
  body('email').trim().toLowerCase().isEmail().withMessage('Email no válido'),
  body('password').isLength({ min: 1 }).withMessage('La contraseña es obligatoria')
];

// Bloqueo tras varios intentos fallidos seguidos
const MAX_INTENTOS = 5;
const BLOQUEO_MS = 15 * 60 * 1000;
const intentosFallidos = new Map();

function minutosBloqueoRestantes(email) {
  const reg = intentosFallidos.get(email);
  if (!reg || reg.intentos < MAX_INTENTOS) return 0;
  const transcurrido = Date.now() - reg.ultimoFallo;
  if (transcurrido >= BLOQUEO_MS) {
    intentosFallidos.delete(email);
    return 0;
  }
  return Math.ceil((BLOQUEO_MS - transcurrido) / 60000);
}

function registrarFallo(email) {
  const reg = intentosFallidos.get(email) || { intentos: 0, ultimoFallo: 0 };
  reg.intentos += 1;
  reg.ultimoFallo = Date.now();
  intentosFallidos.set(email, reg);
}

function limpiarFallos(email) {
  intentosFallidos.delete(email);
}

function comprobarValidacion(req, res) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    res.status(400).json({
      error: errores.array()[0].msg,
      detalles: errores.array().map(e => ({ campo: e.path, mensaje: e.msg }))
    });
    return false;
  }
  return true;
}

router.post('/registro', reglasRegistro, async (req, res, next) => {
  if (!comprobarValidacion(req, res)) return;

  try {
    const { nombre, email, password } = req.body;

    // Comprobar que el email no esté ya registrado
    const [existentes] = await db.query(
      'SELECT id_usuario FROM usuarios WHERE email = ?',
      [email]
    );
    if (existentes.length > 0) {
      return res.status(409).json({ error: 'Ya existe una cuenta con ese email' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [resultado] = await db.query(
      `INSERT INTO usuarios (nombre, email, password_hash, rol, activo)
       VALUES (?, ?, ?, 'usuario', TRUE)`,
      [nombre, email, passwordHash]
    );

    res.status(201).json({
      ok: true,
      mensaje: 'Cuenta creada correctamente. Ya puedes iniciar sesión.',
      idUsuario: resultado.insertId
    });
  } catch (err) {
    next(err);
  }
});

router.post('/login', reglasLogin, async (req, res, next) => {
  if (!comprobarValidacion(req, res)) return;

  try {
    const { email, password } = req.body;

    const minutos = minutosBloqueoRestantes(email);
    if (minutos > 0) {
      return res.status(429).json({
        error: `Demasiados intentos fallidos. Vuelve a intentarlo en ${minutos} minuto(s).`
      });
    }

    const [filas] = await db.query(
      `SELECT id_usuario, nombre, email, password_hash, rol, activo
       FROM usuarios WHERE email = ?`,
      [email]
    );

    if (filas.length === 0) {
      registrarFallo(email);
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    const usuario = filas[0];

    if (!usuario.activo) {
      return res.status(403).json({ error: 'La cuenta está desactivada. Contacta con el administrador.' });
    }

    const ok = await bcrypt.compare(password, usuario.password_hash);
    if (!ok) {
      registrarFallo(email);
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    limpiarFallos(email);

    await db.query(
      'UPDATE usuarios SET ultimo_acceso = NOW() WHERE id_usuario = ?',
      [usuario.id_usuario]
    );

    req.session.usuario = {
      id: usuario.id_usuario,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    };

    res.json({ ok: true, usuario: req.session.usuario });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res, next) => {
  if (!req.session) {
    return res.json({ ok: true });
  }
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('huellacero.sid');
    res.json({ ok: true });
  });
});

router.get('/yo', (req, res) => {
  res.json({ usuario: req.session.usuario || null });
});

module.exports = router;
