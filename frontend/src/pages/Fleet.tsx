export function Fleet() {
  const vehicles = [
    {
      id: 1,
      name: 'Mercedes S-Class Sedan',
      type: 'Sedan',
      capacity: '4 Passengers',
      image: '🚗',
      features: ['Leather Interior', 'Premium Audio', 'Wi-Fi', 'USB Charging'],
      price: '$75/hour',
      description: 'Sleek and sophisticated for business and personal travel'
    },
    {
      id: 2,
      name: 'Cadillac Escalade',
      type: 'SUV',
      capacity: '6 Passengers',
      image: '🚙',
      features: ['Spacious', 'Entertainment System', 'Climate Control', 'Leather'],
      price: '$95/hour',
      description: 'Perfect for groups and special events'
    },
    {
      id: 3,
      name: 'Lincoln Continental',
      type: 'Luxury Sedan',
      capacity: '4 Passengers',
      image: '🚗',
      features: ['Premium Comfort', 'Advanced Safety', 'Sunroof', 'Massage Seats'],
      price: '$85/hour',
      description: 'Ultimate luxury and comfort for the discerning traveler'
    },
    {
      id: 4,
      name: 'Range Rover',
      type: 'Luxury SUV',
      capacity: '6 Passengers',
      image: '🚙',
      features: ['All-Terrain', 'Luxury Interior', 'Premium Sound', 'Climate Zones'],
      price: '$105/hour',
      description: 'Style and capability combined'
    },
    {
      id: 5,
      name: 'BMW 7 Series',
      type: 'Executive Sedan',
      capacity: '5 Passengers',
      image: '🚗',
      features: ['Performance', 'Tech-Forward', 'Elegant Design', 'Smooth Ride'],
      price: '$80/hour',
      description: 'Executive excellence and performance'
    },
    {
      id: 6,
      name: 'Limousine',
      type: 'Extended',
      capacity: '8 Passengers',
      image: '🚘',
      features: ['Stretch Interior', 'Bar Service', 'Multi-Zone Climate', 'Mood Lighting'],
      price: '$150/hour',
      description: 'The ultimate luxury experience for special occasions'
    },
  ]

  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-br from-ink via-ink-2 to-ink-3 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-serif text-white mb-4">Our Luxury Fleet</h1>
          <p className="text-lg text-fog">Premium vehicles for every occasion</p>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-20 bg-ink">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="bg-ink-2 rounded-lg overflow-hidden border border-ink-3 hover:border-gold transition">
                {/* Vehicle Image Placeholder */}
                <div className="bg-gradient-to-br from-gold/10 to-transparent h-40 flex items-center justify-center text-6xl">
                  {vehicle.image}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-serif text-white">{vehicle.name}</h3>
                      <p className="text-gold text-sm font-sans font-bold">{vehicle.type}</p>
                    </div>
                    <span className="text-gold-2 font-serif font-bold">{vehicle.price}</span>
                  </div>

                  <p className="text-fog text-sm mb-4">{vehicle.description}</p>

                  {/* Capacity */}
                  <p className="text-white text-sm mb-3">👥 {vehicle.capacity}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {vehicle.features.map((feature, idx) => (
                        <span key={idx} className="bg-ink text-gold text-xs px-2 py-1 rounded border border-gold/30">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Book Button */}
                  <button className="w-full bg-gold text-ink py-2 rounded font-sans font-bold hover:bg-gold-2 transition">
                    Book This Vehicle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-ink-2 border-t border-ink-3">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-serif text-white mb-8">Premium Fleet Benefits</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">Impeccable Maintenance</h3>
              <p className="text-fog">Every vehicle is regularly serviced and maintained to the highest standards.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">Professional Drivers</h3>
              <p className="text-fog">Our chauffeurs are trained, vetted, and dedicated to your satisfaction.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">Latest Technology</h3>
              <p className="text-fog">All vehicles equipped with modern amenities and entertainment systems.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-gold mb-3">Clean & Sanitized</h3>
              <p className="text-fog">Every vehicle is thoroughly cleaned before and after each trip.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
