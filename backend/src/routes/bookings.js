import express from 'express'
import { body, validationResult } from 'express-validator'
import { authMiddleware } from '../middleware/auth.js'
import {
  createBooking,
  getBookingById,
  getUserBookings,
  getAllBookings,
  updateBooking,
  cancelBooking,
  getVehicleById,
} from '../db.js'

const router = express.Router()

// Create booking (protected)
router.post(
  '/',
  authMiddleware,
  [
    body('vehicleId').isInt(),
    body('pickupLocation').trim().notEmpty(),
    body('dropoffLocation').trim().notEmpty(),
    body('date').isISO8601(),
    body('time').matches(/^\d{2}:\d{2}$/),
    body('passengers').isInt({ min: 1, max: 8 }),
  ],
  (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { vehicleId, pickupLocation, dropoffLocation, date, time, passengers, specialRequests } = req.body

      // Verify vehicle exists
      const vehicle = getVehicleById(vehicleId)
      if (!vehicle) {
        return res.status(404).json({ error: 'Vehicle not found' })
      }

      // Check capacity
      if (passengers > vehicle.capacity) {
        return res.status(400).json({
          error: `Vehicle capacity is ${vehicle.capacity} passengers`,
        })
      }

      // Calculate fare (simplified - hourly rate, assume 2 hour minimum or estimate based on trip)
      const estimatedFare = vehicle.pricePerHour * 2 // Minimum 2 hours

      const booking = createBooking({
        userId: req.userId,
        vehicleId,
        vehicleType: vehicle.type,
        vehicleName: vehicle.name,
        pickupLocation,
        dropoffLocation,
        date,
        time,
        passengers,
        specialRequests: specialRequests || '',
        estimatedFare,
        status: 'pending',
      })

      res.status(201).json(booking)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }
)

// Get user's bookings (protected)
router.get('/my-bookings', authMiddleware, (req, res) => {
  try {
    const bookings = getUserBookings(req.userId)
    res.json(bookings)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get all bookings (admin only - simplified)
router.get('/all', (req, res) => {
  try {
    const bookings = getAllBookings()
    res.json(bookings)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get booking by ID (protected)
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const booking = getBookingById(parseInt(req.params.id))
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check ownership
    if (booking.userId !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    res.json(booking)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Update booking (protected)
router.put('/:id', authMiddleware, (req, res) => {
  try {
    const booking = getBookingById(parseInt(req.params.id))
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check ownership
    if (booking.userId !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    // Can only update if pending
    if (booking.status !== 'pending') {
      return res.status(400).json({ error: 'Cannot modify this booking' })
    }

    const updated = updateBooking(parseInt(req.params.id), req.body)
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Cancel booking (protected)
router.post('/:id/cancel', authMiddleware, (req, res) => {
  try {
    const booking = getBookingById(parseInt(req.params.id))
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    // Check ownership
    if (booking.userId !== req.userId) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    // Can only cancel if pending or confirmed
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({ error: 'Cannot cancel this booking' })
    }

    const cancelled = cancelBooking(parseInt(req.params.id))
    res.json(cancelled)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
