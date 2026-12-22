import bcrypt from 'bcryptjs'
import PortfolioProfile from '../models/PortfolioProfile.js'
import Project from '../models/Project.js'
import Skill from '../models/Skill.js'
import Experience from '../models/Experience.js'
import Education from '../models/Education.js'
import AdminUser from '../models/AdminUser.js'
import { defaultPortfolio } from '../data/defaultPortfolio.js'

/** Seeds empty portfolio collections and ensures a default admin user exists. */
export async function seedDatabase({ reset = false } = {}) {
  if (reset) {
    await Promise.all([
      PortfolioProfile.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Experience.deleteMany({}),
      Education.deleteMany({}),
    ])
  }

  const [profileCount, projectCount, skillCount, expCount, eduCount, adminCount] = await Promise.all([
    PortfolioProfile.countDocuments(),
    Project.countDocuments(),
    Skill.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    AdminUser.countDocuments(),
  ])

  const tasks = []

  if (profileCount === 0) {
    tasks.push(PortfolioProfile.create(defaultPortfolio.profile))
  }
  if (projectCount === 0) {
    tasks.push(Project.insertMany(defaultPortfolio.projects))
  }
  if (skillCount === 0) {
    tasks.push(Skill.insertMany(defaultPortfolio.skills))
  }
  if (expCount === 0) {
    tasks.push(Experience.insertMany(defaultPortfolio.experience))
  }
  if (eduCount === 0) {
    tasks.push(Education.insertMany(defaultPortfolio.education))
  }

  if (adminCount === 0) {
    const email = (process.env.ADMIN_EMAIL || defaultPortfolio.profile.email).toLowerCase()
    const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!'
    const passwordHash = await bcrypt.hash(password, 10)
    tasks.push(
      AdminUser.create({
        name: defaultPortfolio.profile.fullName,
        email,
        passwordHash,
      })
    )
  }

  if (tasks.length > 0) {
    await Promise.all(tasks)
    console.log('[seed] Portfolio collections seeded successfully.')
  }
}
