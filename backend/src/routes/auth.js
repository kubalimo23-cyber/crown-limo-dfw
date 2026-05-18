import express from 'express'
import bcrypt from 'bcryptjs'
import { body, validationResult } from 'express-validator'
import { generateToken, authMiddleware } from '../middleware/auth.js'
import { createUser, getUserByEmail, getUserById } from '../db.js'

const router = express.Router()

// Register
router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('name').trim().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { email, password, name, phone } = req.body

    // Check if user exists
    if (getUserByEmail(email)) {
      return res.status(409).json({ error: 'Email already registered' })
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10)
      const user = createUser({
        email,
        password: hashedPassword,
        name,
        phone,
      })

      const token = generateToken(user.id, user.email)

      res.status(201).json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          phone: user.phone,
        },
      })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }
)

// Login
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    try {
      const user = getUserByEmail(email)
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const passwordMatch = await bcrypt.compare(password, user.password)
      if (!passwordMatch) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const token = generateToken(user.id, user.email)

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          phone: user.phone,
        },
      })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }
)

// Get current user
router.get('/me', authMiddleware, (req, res) => {
  const user = getUserById(req.userId)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }

  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    phone: user.phone,
  })
})

export default router
