import bcrypt from 'bcryptjs'
import AdminUser from '../models/AdminUser.js'
import { signAdminToken } from '../middleware/auth.js'

export async function login(req, res, next) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' })
    }

    const user = await AdminUser.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const token = signAdminToken(user)
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (error) {
    next(error)
  }
}

export async function getMe(req, res) {
  res.json({ user: { id: req.user.sub, name: req.user.name, email: req.user.email } })
}
