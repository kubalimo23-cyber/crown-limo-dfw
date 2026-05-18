import jwt from 'jsonwebtoken'
import { config } from '../config.js'

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = authHeader.substring(7)

  try {
    const decoded = jwt.verify(token, config.jwtSecret)
    req.userId = decoded.id
    req.userEmail = decoded.email
    next()
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

export function generateToken(userId, email) {
  return jwt.sign(
    { id: userId, email },
    config.jwtSecret,
    { expiresIn: config.jwtExpire }
  )
}
