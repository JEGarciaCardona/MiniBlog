function notFoundHandler(req, res) {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === '23505') {
    return res.status(400).json({ error: 'Ya existe un registro con ese email.' });
  }
  if (error.code === '23503') {
    return res.status(400).json({ error: 'La referencia indicada no existe o está en uso.' });
  }
  if (error.code === '23502' || error.code === '22P02') {
    return res.status(400).json({ error: 'Los datos enviados no son válidos.' });
  }

  return res.status(500).json({ error: 'Error interno del servidor.' });
}

module.exports = { notFoundHandler, errorHandler };
