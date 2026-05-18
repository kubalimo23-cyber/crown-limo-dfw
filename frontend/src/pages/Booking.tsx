import { useState } from 'react'

export function Booking() {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    date: '',
    time: '',
    passengers: '1',
    vehicleType: 'sedan',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend API
    console.log('Booking submitted:', formData)
    alert('Thank you! We will confirm your booking shortly.')
  }

  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-br from-ink via-ink-2 to-ink-3 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-serif text-white mb-4">Book Your Ride</h1>
          <p className="text-lg text-fog">Fast, easy, and secure booking</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-ink">
        <div className="max-w-3xl mx-auto px-6">
          <form onSubmit={handleSubmit} className="bg-ink-2 border border-ink-3 rounded-lg p-8">
            {/* Trip Details */}
            <h2 className="text-2xl font-serif text-white mb-6">Trip Details</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white font-sans font-bold mb-2">Pickup Location *</label>
                <input
                  type="text"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  placeholder="Enter pickup address"
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
              <div>
                <label className="block text-white font-sans font-bold mb-2">Dropoff Location *</label>
                <input
                  type="text"
                  name="dropoffLocation"
                  value={formData.dropoffLocation}
                  onChange={handleChange}
                  placeholder="Enter destination address"
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-white font-sans font-bold mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
              <div>
                <label className="block text-white font-sans font-bold mb-2">Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
              <div>
                <label className="block text-white font-sans font-bold mb-2">Passengers *</label>
                <select
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                >
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  <option>7</option>
                  <option>8+</option>
                </select>
              </div>
            </div>

            {/* Vehicle Selection */}
            <h2 className="text-2xl font-serif text-white mb-6 mt-10">Select Vehicle</h2>
            
            <div className="mb-6">
              <label className="block text-white font-sans font-bold mb-3">Vehicle Type *</label>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { id: 'sedan', label: 'Luxury Sedan', icon: '🚗', price: '$75/hr' },
                  { id: 'suv', label: 'Premium SUV', icon: '🚙', price: '$95/hr' },
                  { id: 'limo', label: 'Limousine', icon: '🚘', price: '$150/hr' },
                ].map(vehicle => (
                  <label key={vehicle.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="vehicleType"
                      value={vehicle.id}
                      checked={formData.vehicleType === vehicle.id}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <div className={`p-4 rounded border-2 transition ${
                      formData.vehicleType === vehicle.id
                        ? 'border-gold bg-gold/10'
                        : 'border-ink-3 bg-ink hover:border-gold'
                    }`}>
                      <div className="text-3xl mb-2">{vehicle.icon}</div>
                      <p className="text-white font-sans font-bold">{vehicle.label}</p>
                      <p className="text-gold-2 text-sm">{vehicle.price}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Passenger Details */}
            <h2 className="text-2xl font-serif text-white mb-6 mt-10">Your Details</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white font-sans font-bold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
              <div>
                <label className="block text-white font-sans font-bold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                  className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-white font-sans font-bold mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(972) 555-0000"
                required
                className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white font-sans font-bold mb-2">Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any special requests? (e.g., route preferences, music, temperature)"
                rows={4}
                className="w-full bg-ink text-white px-4 py-3 rounded border border-ink-3 focus:border-gold outline-none transition"
              />
            </div>

            {/* Terms & Submit */}
            <div className="mb-6 flex items-start">
              <input type="checkbox" required className="mt-1 mr-3" />
              <p className="text-fog text-sm">
                I agree to the terms and conditions and authorize Crown Limo to contact me regarding this booking
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gold text-ink py-3 rounded font-sans font-bold text-lg hover:bg-gold-2 transition"
            >
              Confirm Booking
            </button>

            <p className="text-fog text-sm text-center mt-4">
              You will receive a confirmation email with booking details and estimated fare
            </p>
          </form>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-ink-2 border-t border-ink-3">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-serif text-white mb-8">Booking Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">✓ Easy Booking</h3>
              <p className="text-fog">Fill out the form and get instant confirmation within minutes.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">✓ Transparent Pricing</h3>
              <p className="text-fog">No hidden fees. Final price includes all applicable charges.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">✓ 24/7 Support</h3>
              <p className="text-fog">Questions? Our support team is always available to help.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
