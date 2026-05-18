import { Link } from 'react-router-dom'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-ink via-ink-2 to-ink-3 py-32 overflow-hidden">
      {/* Background animation particles */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gold rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-gold rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Luxury <span className="text-gold">Limousine</span> Service
            </h1>
            <p className="text-lg text-fog mb-4">
              Experience premier transportation in Dallas-Fort Worth. Book your ride with Crown Limo for unmatched elegance and comfort.
            </p>
            <p className="text-fog mb-8">
              From airport transfers to corporate events, we provide white-glove service you can trust.
            </p>
            
            <div className="flex gap-4">
              <Link 
                to="/booking"
                className="bg-gold text-ink px-8 py-3 rounded font-sans font-bold hover:bg-gold-2 transition"
              >
                Book Now
              </Link>
              <button className="border-2 border-gold text-gold px-8 py-3 rounded font-sans font-bold hover:bg-gold hover:text-ink transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right - Fleet showcase */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent rounded-lg"></div>
            <div className="relative h-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-gold-2 font-sans font-bold text-sm mb-2">LUXURY FLEET</p>
                <h3 className="text-3xl font-serif text-white mb-4">Premium Vehicles</h3>
                <p className="text-fog mb-6">Choose from our collection of luxury sedans and SUVs</p>
                <Link 
                  to="/fleet"
                  className="inline-block text-gold hover:text-gold-2 transition font-sans font-bold"
                >
                  View Our Fleet →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
