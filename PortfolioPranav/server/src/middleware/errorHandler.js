export function errorHandler(err, _req, res, _next) {
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message)
    return res.status(400).json({ error: details[0] || 'Validation failed', details })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid resource ID' })
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'A record with that value already exists.' })
  }

  const status = err.statusCode || 500
  if (status >= 500) {
    console.error('[server error]', err)
  }
  const message = status >= 500 && process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  res.status(status).json({ error: message || 'Internal server error' })
}
