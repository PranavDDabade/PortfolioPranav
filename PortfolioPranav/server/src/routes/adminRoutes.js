import { Router } from 'express'
import Project from '../models/Project.js'
import Skill from '../models/Skill.js'
import Experience from '../models/Experience.js'
import Education from '../models/Education.js'
import {
  createOrderedCrud,
  deleteMessage,
  listMessages,
  updateMessageStatus,
  updateProfile,
} from '../controllers/adminController.js'
import { requireAuth } from '../middleware/auth.js'
import { requireDb } from '../middleware/requireDb.js'

const router = Router()
router.use(requireDb, requireAuth)

function mountCrud(basePath, Model, label) {
  const handlers = createOrderedCrud(Model, label)
  router.post(basePath, handlers.create)
  router.put(`${basePath}/:id`, handlers.update)
  router.delete(`${basePath}/:id`, handlers.remove)
}

router.put('/profile', updateProfile)
mountCrud('/projects', Project, 'Project')
mountCrud('/skills', Skill, 'Skill')
mountCrud('/experience', Experience, 'Experience')
mountCrud('/education', Education, 'Education')

router.get('/messages', listMessages)
router.patch('/messages/:id', updateMessageStatus)
router.delete('/messages/:id', deleteMessage)

export default router
