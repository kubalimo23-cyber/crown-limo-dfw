import express from 'express'
import { getAllVehicles, getVehicleById, getAvailableVehicles } from '../db.js'

const router = express.Router()

// Get all vehicles
router.get('/', (req, res) => {
  try {
    const vehicles = getAllVehicles()
    res.json(vehicles)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get vehicle by ID
router.get('/:id', (req, res) => {
  try {
    const vehicle = getVehicleById(parseInt(req.params.id))
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' })
    }
    res.json(vehicle)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get available vehicles by capacity
router.get('/available/:capacity', (req, res) => {
  try {
    const capacity = parseInt(req.params.capacity)
    const vehicles = getAvailableVehicles(capacity)
    res.json(vehicles)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
