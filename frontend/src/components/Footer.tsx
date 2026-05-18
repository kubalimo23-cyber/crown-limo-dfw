import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-ink-3 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-gold font-serif text-xl mb-4">Crown Limo DFW</h3>
            <p className="text-fog text-sm">Premium luxury limousine service for Dallas-Fort Worth area.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-sans font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-fog text-sm">
              <li><Link to="/" className="hover:text-gold transition">Home</Link></li>
              <li><Link to="/fleet" className="hover:text-gold transition">Our Fleet</Link></li>
              <li><Link to="/pricing" className="hover:text-gold transition">Pricing</Link></li>
              <li><Link to="/booking" className="hover:text-gold transition">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-sans font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-fog text-sm">
              <li>Airport Transfers</li>
              <li>Corporate Events</li>
              <li>Wedding Services</li>
              <li>Night Out</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-sans font-bold mb-4">Contact</h4>
            <p className="text-fog text-sm mb-2">📞 (972) 555-LIMO</p>
            <p className="text-fog text-sm">✉️ info@crownlimodfw.com</p>
            <p className="text-fog text-sm mt-2">Dallas-Fort Worth, TX</p>
          </div>
        </div>

        <div className="border-t border-ink-3 pt-8 flex justify-between items-center text-fog text-sm">
          <p>&copy; 2026 Crown Limo DFW. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition">Privacy</a>
            <a href="#" className="hover:text-gold transition">Terms</a>
            <a href="#" className="hover:text-gold transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
