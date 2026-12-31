import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import PortfolioProfile from './models/PortfolioProfile.js'
import Project from './models/Project.js'
import Skill from './models/Skill.js'
import { defaultPortfolio } from './data/defaultPortfolio.js'

/**
 * Copies the projects, skills and two profile fields from defaultPortfolio.js into MongoDB.
 * Matches by name, so nothing is deleted. Messages, the admin login, experience and education
 * are not touched. Edits made on the admin page to these same projects and skills are replaced.
 */
async function run() {
  if (!(await connectDB())) {
    console.error('[content] MongoDB is unreachable. Nothing was changed.')
    process.exit(1)
  }

  const { profile, projects, skills } = defaultPortfolio
  for (const project of projects) {
    await Project.updateOne({ name: project.name }, { $set: project }, { upsert: true, runValidators: true })
  }
  for (const skill of skills) {
    await Skill.updateOne({ number: skill.number }, { $set: skill }, { upsert: true, runValidators: true })
  }
  await PortfolioProfile.updateOne({}, { $set: { linkedin: profile.linkedin, workSummary: profile.workSummary } })

  await mongoose.disconnect()
  console.log(`[content] Updated ${projects.length} projects and ${skills.length} skill groups.`)
}

run().catch((err) => {
  console.error('[content] Failed:', err.message)
  process.exit(1)
})
