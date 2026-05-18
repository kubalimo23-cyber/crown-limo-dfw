// Mock database - in production, use MongoDB
const users = new Map()
const vehicles = new Map()
const bookings = new Map()

let userId = 1
let vehicleId = 1
let bookingId = 1

// Sample vehicles
export function initializeDatabase() {
  const sampleVehicles = [
    {
      id: vehicleId++,
      name: 'Mercedes S-Class Sedan',
      type: 'sedan',
      capacity: 4,
      pricePerHour: 75,
      description: 'Sleek and sophisticated for business and personal travel',
      image: '🚗',
      features: ['Leather Interior', 'Premium Audio', 'Wi-Fi', 'USB Charging'],
      available: true,
    },
    {
      id: vehicleId++,
      name: 'Cadillac Escalade',
      type: 'suv',
      capacity: 6,
      pricePerHour: 95,
      description: 'Perfect for groups and special events',
      image: '🚙',
      features: ['Spacious', 'Entertainment System', 'Climate Control', 'Leather'],
      available: true,
    },
    {
      id: vehicleId++,
      name: 'Lincoln Continental',
      type: 'luxury-sedan',
      capacity: 4,
      pricePerHour: 85,
      description: 'Ultimate luxury and comfort for the discerning traveler',
      image: '🚗',
      features: ['Premium Comfort', 'Advanced Safety', 'Sunroof', 'Massage Seats'],
      available: true,
    },
    {
      id: vehicleId++,
      name: 'Range Rover',
      type: 'luxury-suv',
      capacity: 6,
      pricePerHour: 105,
      description: 'Style and capability combined',
      image: '🚙',
      features: ['All-Terrain', 'Luxury Interior', 'Premium Sound', 'Climate Zones'],
      available: true,
    },
    {
      id: vehicleId++,
      name: 'BMW 7 Series',
      type: 'executive-sedan',
      capacity: 5,
      pricePerHour: 80,
      description: 'Executive excellence and performance',
      image: '🚗',
      features: ['Performance', 'Tech-Forward', 'Elegant Design', 'Smooth Ride'],
      available: true,
    },
    {
      id: vehicleId++,
      name: 'Limousine',
      type: 'limousine',
      capacity: 8,
      pricePerHour: 150,
      description: 'The ultimate luxury experience for special occasions',
      image: '🚘',
      features: ['Stretch Interior', 'Bar Service', 'Multi-Zone Climate', 'Mood Lighting'],
      available: true,
    },
  ]

  sampleVehicles.forEach(v => {
    vehicles.set(v.id, v)
  })
}

// User operations
export function createUser(userData) {
  const user = {
    id: userId++,
    ...userData,
    createdAt: new Date(),
  }
  users.set(user.id, user)
  return user
}

export function getUserById(id) {
  return users.get(id)
}

export function getUserByEmail(email) {
  for (const user of users.values()) {
    if (user.email === email) return user
  }
  return null
}

export function updateUser(id, updates) {
  const user = users.get(id)
  if (!user) return null
  const updated = { ...user, ...updates, updatedAt: new Date() }
  users.set(id, updated)
  return updated
}

// Vehicle operations
export function getAllVehicles() {
  return Array.from(vehicles.values())
}

export function getVehicleById(id) {
  return vehicles.get(id)
}

export function getAvailableVehicles(capacity) {
  return Array.from(vehicles.values()).filter(
    v => v.available && v.capacity >= capacity
  )
}

// Booking operations
export function createBooking(bookingData) {
  const booking = {
    id: bookingId++,
    ...bookingData,
    status: 'pending',
    createdAt: new Date(),
  }
  bookings.set(booking.id, booking)
  return booking
}

export function getBookingById(id) {
  return bookings.get(id)
}

export function getUserBookings(userId) {
  return Array.from(bookings.values()).filter(b => b.userId === userId)
}

export function getAllBookings() {
  return Array.from(bookings.values())
}

export function updateBooking(id, updates) {
  const booking = bookings.get(id)
  if (!booking) return null
  const updated = { ...booking, ...updates, updatedAt: new Date() }
  bookings.set(id, updated)
  return updated
}

export function cancelBooking(id) {
  const booking = bookings.get(id)
  if (!booking) return null
  booking.status = 'cancelled'
  booking.cancelledAt = new Date()
  bookings.set(id, booking)
  return booking
}

// Initialize database with sample vehicles
initializeDatabase()
