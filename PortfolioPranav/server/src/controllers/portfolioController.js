import PortfolioProfile from '../models/PortfolioProfile.js'
import Project from '../models/Project.js'
import Skill from '../models/Skill.js'
import Experience from '../models/Experience.js'
import Education from '../models/Education.js'
import ContactMessage from '../models/ContactMessage.js'
import { isDbConnected } from '../config/db.js'
import { defaultPortfolio } from '../data/defaultPortfolio.js'

export async function getPortfolio(_req, res, next) {
  try {
    if (!isDbConnected()) {
      return res.json({ source: 'fallback', ...defaultPortfolio })
    }

    const [profile, projects, skills, experience, education] = await Promise.all([
      PortfolioProfile.findOne().lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
      Skill.find().sort({ order: 1, number: 1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: 1 }).lean(),
      Education.find().sort({ order: 1, createdAt: 1 }).lean(),
    ])

    if (!profile) {
      return res.json({ source: 'fallback', ...defaultPortfolio })
    }

    res.json({
      source: 'mongodb',
      profile,
      projects,
      skills,
      experience,
      education,
    })
  } catch (error) {
    next(error)
  }
}

export async function submitContact(req, res, next) {
  try {
    const name = String(req.body?.name || '').trim()
    const email = String(req.body?.email || '').trim()
    const subject = String(req.body?.subject || 'Portfolio Inquiry').trim()
    const message = String(req.body?.message || '').trim()

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' })
    }

    const saved = await ContactMessage.create({ name, email, subject, message })
    res.status(201).json({
      message: 'Thanks for reaching out! Your message has been received.',
      id: saved._id,
      createdAt: saved.createdAt,
    })
  } catch (error) {
    next(error)
  }
}
