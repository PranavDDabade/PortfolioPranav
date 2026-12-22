import { isDbConnected } from '../config/db.js'

export function requireDb(_req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: 'MongoDB is currently disconnected. Configure MONGODB_URI in server/.env and ensure MongoDB is running.',
    })
  }
  next()
}
