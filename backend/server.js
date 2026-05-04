// Servidor principal de HUELLACERO.

require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');

const db = require('./db');
const { manejadorErrores, rutaNoEncontrada } = require('./middleware/errores');

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const enProduccion = process.env.NODE_ENV === 'production';

if (enProduccion) {
  app.set('trust proxy', 1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || 'huellacero_dev_secret',
  name: 'huellacero.sid',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: enProduccion,
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.get('/api/ping', (req, res) => {
  res.json({ ok: true, mensaje: 'HUELLACERO API funcionando' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/perfil', require('./routes/perfil'));
app.use('/api/correos', require('./routes/correos'));
app.use('/api/cuentas', require('./routes/cuentas'));
app.use('/api/servicios', require('./routes/servicios'));
app.use('/api/guias', require('./routes/guias'));
app.use('/api/brechas', require('./routes/brechas'));
app.use('/api/comprobaciones', require('./routes/comprobaciones'));
app.use('/api/tareas', require('./routes/tareas'));
app.use('/api/informe', require('./routes/informe'));
app.use('/api/admin', require('./routes/admin'));

app.use(express.static(path.join(__dirname, 'public')));

// Cualquier ruta que no sea /api devuelve el index del frontend.
app.get(/^\/(?!api).*/, (req, res, next) => {
  const indexPath = path.join(__dirname, 'public', 'index.html');
  res.sendFile(indexPath, err => {
    if (err) next();
  });
});

app.use('/api', rutaNoEncontrada);
app.use(manejadorErrores);

async function arrancar() {
  try {
    await db.query('SELECT 1');
    console.log('Conexión a MySQL correcta.');
  } catch (err) {
    console.error('No se ha podido conectar a MySQL:', err.message);
    console.error('Comprueba que MySQL está arrancado y que el archivo .env tiene los datos correctos.');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Servidor HUELLACERO escuchando en http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  arrancar();
}

module.exports = app;
