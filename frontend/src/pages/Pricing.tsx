export function Pricing() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-br from-ink via-ink-2 to-ink-3 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-serif text-white mb-4">Pricing</h1>
          <p className="text-lg text-fog">Transparent rates for all services</p>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-20 bg-ink">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Service Pricing */}
            <div>
              <h2 className="text-3xl font-serif text-white mb-8">Service Pricing</h2>
              <div className="space-y-6">
                {[
                  { service: 'Airport Transfer', price: '$45+', desc: 'One-way to/from airport' },
                  { service: 'Hourly Service', price: '$75+', desc: '1-hour minimum' },
                  { service: 'Corporate Package', price: '$200+', desc: '4-hour minimum' },
                  { service: 'Event Package', price: '$400+', desc: '8-hour service' },
                  { service: 'Custom Quote', price: 'Call us', desc: 'Special requests' },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start pb-6 border-b border-ink-3">
                    <div>
                      <h3 className="text-lg font-sans font-bold text-white">{item.service}</h3>
                      <p className="text-fog text-sm">{item.desc}</p>
                    </div>
                    <span className="text-gold-2 font-serif text-xl font-bold">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicle Pricing */}
            <div>
              <h2 className="text-3xl font-serif text-white mb-8">Vehicle Rates (Hourly)</h2>
              <div className="space-y-6">
                {[
                  { vehicle: 'Mercedes S-Class', price: '$75/hr', capacity: '4' },
                  { vehicle: 'Lincoln Continental', price: '$85/hr', capacity: '4' },
                  { vehicle: 'BMW 7 Series', price: '$80/hr', capacity: '5' },
                  { vehicle: 'Cadillac Escalade', price: '$95/hr', capacity: '6' },
                  { vehicle: 'Range Rover', price: '$105/hr', capacity: '6' },
                  { vehicle: 'Extended Limousine', price: '$150/hr', capacity: '8' },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start pb-6 border-b border-ink-3">
                    <div>
                      <h3 className="text-lg font-sans font-bold text-white">{item.vehicle}</h3>
                      <p className="text-fog text-sm">Up to {item.capacity} passengers</p>
                    </div>
                    <span className="text-gold-2 font-serif text-xl font-bold">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Special Packages */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-ink-3">
            {[
              {
                name: 'Standard',
                price: '$300+',
                desc: '4-hour airport transfer package',
                features: ['Professional Driver', 'Vehicle of choice', 'Phone tracking', 'Complimentary water']
              },
              {
                name: 'Premium',
                price: '$600+',
                desc: '8-hour corporate event package',
                features: ['Dedicated driver', 'Multiple stops', 'Premium vehicle', 'Refreshments', 'Priority support']
              },
              {
                name: 'Luxury',
                price: '$1,200+',
                desc: 'All-day VIP experience',
                features: ['Luxury fleet', 'Dedicated driver', 'Unlimited stops', 'Bar service', 'Entertainment', '24/7 support']
              },
            ].map((pkg, idx) => (
              <div key={idx} className="bg-ink-2 border-2 border-ink-3 rounded-lg p-8 hover:border-gold transition">
                <h3 className="text-2xl font-serif text-gold mb-2">{pkg.name}</h3>
                <p className="text-gold-2 font-serif text-2xl font-bold mb-3">{pkg.price}</p>
                <p className="text-fog text-sm mb-6">{pkg.desc}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, fidx) => (
                    <li key={fidx} className="text-white text-sm flex items-start">
                      <span className="text-gold mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-gold text-ink py-2 rounded font-sans font-bold hover:bg-gold-2 transition">
                  Select Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-ink-2 border-t border-ink-3">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-serif text-white mb-12 text-center">Pricing FAQ</h2>
          <div className="space-y-6">
            {[
              { q: 'Is there a minimum booking?', a: 'Yes, most services have a 1-hour minimum.' },
              { q: 'Do you offer discounts for multiple bookings?', a: 'Yes! Contact us for corporate and frequent customer rates.' },
              { q: 'Are gratuities included?', a: 'No, gratuities are not included and are appreciated.' },
              { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, cash, and bank transfers.' },
              { q: 'Can I get a custom quote?', a: 'Absolutely! Call us or use our contact form for special requests.' },
            ].map((faq, idx) => (
              <div key={idx} className="bg-ink border border-ink-3 p-6 rounded-lg">
                <h3 className="text-lg font-sans font-bold text-gold mb-2">{faq.q}</h3>
                <p className="text-fog">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
