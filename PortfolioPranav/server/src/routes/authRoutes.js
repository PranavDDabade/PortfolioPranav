import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { getMe, login } from '../controllers/authController.js'
import { requireAuth } from '../middleware/auth.js'
import { requireDb } from '../middleware/requireDb.js'

const router = Router()

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait a few minutes.' },
})

router.post('/login', authLimiter, requireDb, login)
router.get('/me', requireAuth, getMe)

export default router
