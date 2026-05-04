const express = require('express');
const db = require('../db');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requiereAuth);

router.get('/', async (req, res, next) => {
  try {
    const [filas] = await db.query(
      'SELECT * FROM brechas_conocidas ORDER BY fecha_brecha DESC'
    );
    res.json(filas);
  } catch (err) { next(err); }
});

module.exports = router;
