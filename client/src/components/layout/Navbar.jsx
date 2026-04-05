import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function DNAIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M8 4C8 4 14 8 20 4" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 10C8 10 14 14 20 10" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 16C8 16 14 20 20 16" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 22C8 22 14 26 20 22" stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="4" x2="8" y2="24" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="20" y1="4" x2="20" y2="24" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="8" cy="4" r="1.5" fill="#00d4aa"/>
      <circle cx="8" cy="10" r="1.5" fill="#00d4aa"/>
      <circle cx="8" cy="16" r="1.5" fill="#00d4aa"/>
      <circle cx="8" cy="22" r="1.5" fill="#00d4aa"/>
      <circle cx="20" cy="4" r="1.5" fill="#3b82f6"/>
      <circle cx="20" cy="10" r="1.5" fill="#3b82f6"/>
      <circle cx="20" cy="16" r="1.5" fill="#3b82f6"/>
      <circle cx="20" cy="22" r="1.5" fill="#3b82f6"/>
    </svg>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/analyze', label: 'Analyze' },
    { to: '/about', label: 'About' },
  ]
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-navy-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <DNAIcon />
            <span className="text-xl font-bold text-white tracking-tight">
              Gene<span className="text-teal-400">Match</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.to
                    ? 'text-teal-400 bg-teal-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}>
                {link.label}
              </Link>
            ))}
            <Link to="/analyze" className="ml-4 btn-primary text-sm px-5 py-2">
              Start Analysis
            </Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg text-slate-400">
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
              <span className={`block w-6 h-0.5 bg-current ${menuOpen ? 'opacity-0' : ''}`}/>
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
            </div>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-white/5">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm text-slate-300 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="bg-amber-500/10 border-t border-amber-500/20 px-4 py-1.5 text-center">
        <p className="text-xs text-amber-400/80">
          ⚠ Educational demonstration only — not a clinical diagnostic tool. Always consult certified genetic counselors for medical decisions.
        </p>
      </div>
    </nav>
  )
}
