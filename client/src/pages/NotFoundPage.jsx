import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  const [count, setCount] = useState(10)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(c => {
        if (c <= 1) { clearInterval(timer); navigate('/'); }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Animated DNA */}
        <div className="flex justify-center mb-8">
          <svg width="80" height="120" viewBox="0 0 80 120" fill="none" className="opacity-40">
            {[0,1,2,3,4].map(i => (
              <g key={i}>
                <path d={`M10 ${i*24+4}C10 ${i*24+4} 40 ${i*24+16} 70 ${i*24+4}`}
                  stroke="#00d4aa" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="10" cy={i*24+4} r="3" fill="#00d4aa" opacity="0.6"/>
                <circle cx="70" cy={i*24+4} r="3" fill="#3b82f6" opacity="0.6"/>
              </g>
            ))}
            <line x1="10" y1="4" x2="10" y2="100" stroke="#00d4aa" strokeWidth="1" opacity="0.3"/>
            <line x1="70" y1="4" x2="70" y2="100" stroke="#3b82f6" strokeWidth="1" opacity="0.3"/>
          </svg>
        </div>

        <div className="font-mono text-teal-400 text-sm mb-3 tracking-widest">ERROR_404</div>
        <h1 className="text-5xl font-bold text-white mb-4">Sequence Not Found</h1>
        <p className="text-slate-400 mb-8 leading-relaxed">
          The genomic sequence you're looking for doesn't exist in our database.
          This page may have been moved, deleted, or never existed.
        </p>

        <div className="flex gap-4 justify-center mb-8">
          <Link to="/" className="btn-primary px-6 py-3">
            Return Home
          </Link>
          <Link to="/analyze" className="btn-secondary px-6 py-3">
            Start Analysis
          </Link>
        </div>

        <p className="text-slate-600 text-sm font-mono">
          Auto-redirecting in <span className="text-teal-400">{count}s</span>
        </p>
      </div>
    </div>
  )
}
