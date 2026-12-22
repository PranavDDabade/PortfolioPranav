import PortfolioProfile from '../models/PortfolioProfile.js'
import ContactMessage from '../models/ContactMessage.js'

export async function updateProfile(req, res, next) {
  try {
    const { _id, __v, createdAt, updatedAt, ...payload } = req.body || {}
    const existing = await PortfolioProfile.findOne()
    if (!existing) {
      const created = await PortfolioProfile.create(payload)
      return res.json(created)
    }

    Object.assign(existing, payload)
    const updated = await existing.save()
    res.json(updated)
  } catch (error) {
    next(error)
  }
}

/** Shared CRUD handlers for ordered portfolio collections. */
export function createOrderedCrud(Model, resourceName) {
  return {
    async create(req, res, next) {
      try {
        const doc = await Model.create(req.body)
        res.status(201).json(doc)
      } catch (error) {
        next(error)
      }
    },
    async update(req, res, next) {
      try {
        const { _id, __v, createdAt, updatedAt, ...payload } = req.body || {}
        const doc = await Model.findByIdAndUpdate(req.params.id, payload, {
          new: true,
          runValidators: true,
        })
        if (!doc) {
          return res.status(404).json({ error: `${resourceName} not found.` })
        }
        res.json(doc)
      } catch (error) {
        next(error)
      }
    },
    async remove(req, res, next) {
      try {
        const doc = await Model.findByIdAndDelete(req.params.id)
        if (!doc) {
          return res.status(404).json({ error: `${resourceName} not found.` })
        }
        res.json({ deleted: true, id: req.params.id })
      } catch (error) {
        next(error)
      }
    },
  }
}

export async function listMessages(_req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean()
    res.json(messages)
  } catch (error) {
    next(error)
  }
}

export async function updateMessageStatus(req, res, next) {
  try {
    const status = req.body?.status
    if (!['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status. Must be new, read, or replied.' })
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' })
    }
    res.json(updated)
  } catch (error) {
    next(error)
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id)
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' })
    }
    res.json({ deleted: true, id: req.params.id })
  } catch (error) {
    next(error)
  }
}
