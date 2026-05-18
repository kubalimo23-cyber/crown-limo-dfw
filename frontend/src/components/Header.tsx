import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink border-b border-ink-2">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-bold text-gold hover:text-gold-2 transition">
          Crown Limo
        </Link>
        
        <div className="hidden md:flex gap-8">
          <Link to="/" className="text-white hover:text-gold transition font-sans">Home</Link>
          <Link to="/booking" className="text-white hover:text-gold transition font-sans">Book Now</Link>
          <Link to="/fleet" className="text-white hover:text-gold transition font-sans">Our Fleet</Link>
          <Link to="/pricing" className="text-white hover:text-gold transition font-sans">Pricing</Link>
        </div>

        <button className="bg-gold text-ink px-6 py-2 rounded font-sans font-bold hover:bg-gold-2 transition">
          Contact Us
        </button>
      </nav>
    </header>
  )
}
