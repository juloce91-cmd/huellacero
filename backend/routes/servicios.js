const express = require('express');
const { body, param, validationResult } = require('express-validator');

const db = require('../db');
const { requiereAuth, requiereRol } = require('../middleware/auth');

const router = express.Router();

router.get('/', requiereAuth, async (req, res, next) => {
  try {
    const [filas] = await db.query('SELECT * FROM servicios_online ORDER BY nombre');
    res.json(filas);
  } catch (err) { next(err); }
});

router.use(requiereRol('admin', 'gestor'));

router.post('/',
  body('nombre').trim().isLength({ min: 1, max: 150 }).withMessage('Nombre obligatorio'),
  body('categoria').trim().isLength({ min: 1, max: 100 }).withMessage('Categoría obligatoria'),
  body('url').optional({ checkFalsy: true }).trim().isURL().withMessage('URL no válida').isLength({ max: 500 }),
  body('descripcion').optional({ checkFalsy: true }).trim().isLength({ max: 2000 }),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const { nombre, categoria, url, descripcion } = req.body;
      const [r] = await db.query(
        `INSERT INTO servicios_online (nombre, url, categoria, descripcion)
         VALUES (?, ?, ?, ?)`,
        [nombre, url || null, categoria, descripcion || null]
      );
      res.status(201).json({ id_servicio: r.insertId });
    } catch (err) { next(err); }
  }
);

router.put('/:id',
  param('id').isInt({ min: 1 }),
  body('nombre').optional().trim().isLength({ min: 1, max: 150 }),
  body('categoria').optional().trim().isLength({ min: 1, max: 100 }),
  body('url').optional({ checkFalsy: true }).trim().isURL().isLength({ max: 500 }),
  body('descripcion').optional({ checkFalsy: true }).trim().isLength({ max: 2000 }),
  async (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) return res.status(400).json({ error: errores.array()[0].msg });
    try {
      const id = parseInt(req.params.id, 10);
      const cambios = [];
      const valores = [];
      for (const campo of ['nombre', 'categoria', 'url', 'descripcion']) {
        if (req.body[campo] !== undefined) {
          cambios.push(`${campo} = ?`);
          valores.push(req.body[campo] || null);
        }
      }
      if (cambios.length === 0) return res.json({ ok: true });
      valores.push(id);
      const [r] = await db.query(
        `UPDATE servicios_online SET ${cambios.join(', ')} WHERE id_servicio = ?`,
        valores
      );
      if (r.affectedRows === 0) return res.status(404).json({ error: 'Servicio no encontrado' });
      res.json({ ok: true });
    } catch (err) { next(err); }
  }
);

router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    // No se puede eliminar si hay cuentas asociadas
    const [[uso]] = await db.query(
      'SELECT COUNT(*) AS n FROM cuentas_online WHERE id_servicio = ?',
      [id]
    );
    if (uso.n > 0) {
      return res.status(409).json({
        error: `No se puede eliminar: hay ${uso.n} cuenta(s) de usuario asociada(s) a este servicio`
      });
    }
    const [r] = await db.query('DELETE FROM servicios_online WHERE id_servicio = ?', [id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Servicio no encontrado' });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
