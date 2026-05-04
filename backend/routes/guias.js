const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereRol } = require('../middleware/auth');

const router = express.Router();

function esGestorOAdmin(req) {
  const rol = req.session?.usuario?.rol;
  return rol === 'admin' || rol === 'gestor';
}

router.get('/', async (req, res, next) => {
  try {
    const sql = esGestorOAdmin(req)
      ? `SELECT g.id_guia, g.titulo, g.categoria, g.fecha_publicacion, g.activa,
                u.nombre AS autor
         FROM guias g
         JOIN usuarios u ON u.id_usuario = g.id_autor
         ORDER BY g.fecha_publicacion DESC`
      : `SELECT g.id_guia, g.titulo, g.categoria, g.fecha_publicacion,
                u.nombre AS autor
         FROM guias g
         JOIN usuarios u ON u.id_usuario = g.id_autor
         WHERE g.activa = TRUE
         ORDER BY g.fecha_publicacion DESC`;
    const [filas] = await db.query(sql);
    res.json(filas);
  } catch (err) { next(err); }
});

router.get('/:id',
  param('id').isInt({ min: 1 }),
  async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [filas] = await db.query(
        `SELECT g.*, u.nombre AS autor
         FROM guias g
         JOIN usuarios u ON u.id_usuario = g.id_autor
         WHERE g.id_guia = ?`,
        [id]
      );
      if (filas.length === 0) return res.status(404).json({ error: 'Guia no encontrada' });
      const guia = filas[0];
      // Si esta inactiva solo la pueden ver gestor/admin
      if (!guia.activa && !esGestorOAdmin(req)) {
        return res.status(404).json({ error: 'Guia no encontrada' });
      }
      res.json(guia);
    } catch (err) { next(err); }
  }
);

router.post('/', requiereRol('admin', 'gestor'),
  body('titulo').trim().isLength({ min: 1, max: 255 }).withMessage('Título obligatorio'),
  body('contenido').trim().isLength({ min: 1 }).withMessage('Contenido obligatorio'),
  body('categoria').trim().isLength({ min: 1, max: 100 }).withMessage('Categoría obligatoria'),
  body('activa').optional().isBoolean(),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const { titulo, contenido, categoria } = req.body;
      const activa = req.body.activa !== undefined ? !!req.body.activa : true;
      const [r] = await db.query(
        `INSERT INTO guias (titulo, contenido, categoria, id_autor, activa)
         VALUES (?, ?, ?, ?, ?)`,
        [titulo, contenido, categoria, req.session.usuario.id, activa ? 1 : 0]
      );
      res.status(201).json({ id_guia: r.insertId });
    } catch (err) { next(err); }
  }
);

router.put('/:id', requiereRol('admin', 'gestor'),
  param('id').isInt({ min: 1 }),
  async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const cambios = [];
      const valores = [];
      for (const campo of ['titulo', 'contenido', 'categoria']) {
        if (req.body[campo] !== undefined) {
          cambios.push(`${campo} = ?`);
          valores.push(req.body[campo]);
        }
      }
      if (req.body.activa !== undefined) {
        cambios.push('activa = ?');
        valores.push(req.body.activa ? 1 : 0);
      }
      if (cambios.length === 0) return res.json({ ok: true });
      valores.push(id);
      const [r] = await db.query(
        `UPDATE guias SET ${cambios.join(', ')} WHERE id_guia = ?`,
        valores
      );
      if (r.affectedRows === 0) return res.status(404).json({ error: 'Guia no encontrada' });
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

router.delete('/:id', requiereRol('admin', 'gestor'),
  async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [r] = await db.query('DELETE FROM guias WHERE id_guia = ?', [id]);
      if (r.affectedRows === 0) return res.status(404).json({ error: 'Guia no encontrada' });
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

module.exports = router;
