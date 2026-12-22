import jwt from 'jsonwebtoken'

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev-portfolio-secret-change-me'
}

export function signAdminToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), email: user.email, name: user.name },
    getJwtSecret(),
    { expiresIn: '7d' }
  )
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  const token = header.slice(7).trim()
  try {
    req.user = jwt.verify(token, getJwtSecret())
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}
