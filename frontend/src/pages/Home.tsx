import { HeroSection } from '../components/HeroSection'

export function Home() {
  return (
    <main>
      <HeroSection />

      {/* Why Choose Us */}
      <section className="py-20 bg-ink">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-white mb-16 text-center">Why Choose Crown Limo?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '✨',
                title: 'Premium Fleet',
                desc: 'Luxury vehicles meticulously maintained and updated'
              },
              {
                icon: '👔',
                title: 'Professional Drivers',
                desc: 'Vetted, experienced chauffeurs with white-glove service'
              },
              {
                icon: '⏰',
                title: 'Always On Time',
                desc: 'Punctual service with real-time tracking and updates'
              },
              {
                icon: '💰',
                title: 'Competitive Pricing',
                desc: 'Transparent rates with no hidden fees or surcharges'
              },
              {
                icon: '🛡️',
                title: '24/7 Support',
                desc: 'Round-the-clock customer service whenever you need us'
              },
              {
                icon: '📱',
                title: 'Easy Booking',
                desc: 'Simple online booking in just a few clicks'
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-ink-2 p-8 rounded-lg border border-ink-3 hover:border-gold transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-serif text-white mb-3">{feature.title}</h3>
                <p className="text-fog text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-20 bg-ink-2">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-white mb-16 text-center">Our Services</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Airport Transfers',
                desc: 'Get to DFW, Love Field, or other airports in style and comfort'
              },
              {
                title: 'Corporate Events',
                desc: 'Impress clients and guests with premium transportation solutions'
              },
              {
                title: 'Wedding Services',
                desc: 'Make your special day memorable with our elegant wedding packages'
              },
              {
                title: 'Night Out',
                desc: 'Enjoy your night without worrying about driving'
              },
              {
                title: 'Point-to-Point',
                desc: 'Professional transportation between any two locations'
              },
              {
                title: 'Special Events',
                desc: 'Proms, concerts, bachelor parties, and more'
              },
            ].map((service, idx) => (
              <div key={idx} className="bg-ink border border-ink-3 p-8 rounded-lg">
                <h3 className="text-2xl font-serif text-gold mb-3">{service.title}</h3>
                <p className="text-fog">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold/5 to-transparent border-t border-ink-3">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-white mb-6">Ready to Book?</h2>
          <p className="text-lg text-fog mb-8">Experience luxury transportation today</p>
          <button className="bg-gold text-ink px-8 py-4 rounded font-sans font-bold text-lg hover:bg-gold-2 transition">
            Book Your Ride Now
          </button>
        </div>
      </section>
    </main>
  )
}
