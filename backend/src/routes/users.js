import express from 'express'
import { body, validationResult } from 'express-validator'
import { authMiddleware } from '../middleware/auth.js'
import { getUserById, updateUser } from '../db.js'

const router = express.Router()

// Get user profile (protected)
router.get('/profile', authMiddleware, (req, res) => {
  try {
    const user = getUserById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      createdAt: user.createdAt,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Update user profile (protected)
router.put(
  '/profile',
  authMiddleware,
  [
    body('name').optional().trim().notEmpty(),
    body('phone').optional().isMobilePhone(),
  ],
  (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const allowedUpdates = ['name', 'phone']
      const updates = {}
      allowedUpdates.forEach(field => {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field]
        }
      })

      const user = updateUser(req.userId, updates)
      res.json({
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        updatedAt: user.updatedAt,
      })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }
)

export default router
