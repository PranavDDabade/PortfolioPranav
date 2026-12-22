import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { getPortfolio, submitContact } from '../controllers/portfolioController.js'
import { requireDb } from '../middleware/requireDb.js'

const router = Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many contact submissions from this IP. Please try again later.' },
})

router.get('/portfolio', getPortfolio)
router.post('/contact', contactLimiter, requireDb, submitContact)

export default router
