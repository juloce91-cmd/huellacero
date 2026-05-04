function manejadorErrores(err, req, res, next) {
  console.error('[ERROR]', err);
  const status = err.status || 500;
  const mensaje = status >= 500
    ? 'Se ha producido un error en el servidor'
    : (err.message || 'Error desconocido');
  res.status(status).json({ error: mensaje });
}

function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: 'Recurso no encontrado' });
}

module.exports = { manejadorErrores, rutaNoEncontrada };
