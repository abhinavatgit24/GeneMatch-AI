import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const STATS = [
  { value: '12+', label: 'Diseases Screened' },
  { value: '3', label: 'Inheritance Patterns' },
  { value: '100%', label: 'Privacy First' },
  { value: '~3s', label: 'Analysis Time' },
]

const STEPS = [
  {
    num: '01',
    title: 'Upload Genetic Data',
    desc: 'Upload CSV or VCF variant files for both parents, or use our pre-built demo profiles to explore the system.',
    icon: '🧬'
  },
  {
    num: '02',
    title: 'AI-Powered Analysis',
    desc: 'Our engine cross-references variants against a curated disease database and detects carrier status for each parent.',
    icon: '⚙️'
  },
  {
    num: '03',
    title: 'Receive Risk Report',
    desc: 'Get a detailed compatibility report with Mendelian probabilities, disease-by-disease breakdown, and expert recommendations.',
    icon: '📊'
  },
]

const DISEASES = [
  'Sickle Cell Anemia', 'Cystic Fibrosis', 'Tay-Sachs Disease',
  'PKU', 'Beta-Thalassemia', 'Spinal Muscular Atrophy',
  'Gaucher Disease', 'Fragile X', 'Hemophilia A',
  "Wilson's Disease", 'MCAD Deficiency', "Huntington's Disease"
]

function FloatingDNA() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute opacity-10"
          style={{
            left: `${10 + i * 15}%`,
            top: `${Math.random() * 80}%`,
            animation: `pulse ${3 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`
          }}
        >
          <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
            <path d="M5 0C5 0 20 20 35 0" stroke="#00d4aa" strokeWidth="1"/>
            <path d="M5 20C5 20 20 40 35 20" stroke="#00d4aa" strokeWidth="1"/>
            <path d="M5 40C5 40 20 60 35 40" stroke="#00d4aa" strokeWidth="1"/>
            <path d="M5 60C5 60 20 80 35 60" stroke="#00d4aa" strokeWidth="1"/>
            <line x1="5" y1="0" x2="5" y2="80" stroke="#3b82f6" strokeWidth="0.5"/>
            <line x1="35" y1="0" x2="35" y2="80" stroke="#3b82f6" strokeWidth="0.5"/>
          </svg>
        </div>
      ))}
    </div>
  )
}

export default function LandingPage() {
  const [visibleDiseases, setVisibleDiseases] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleDiseases(prev => prev < DISEASES.length ? prev + 1 : prev)
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center grid-overlay">
        <FloatingDNA />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"/>
              <span className="text-teal-400 text-sm font-medium">Genetic Compatibility Analysis Platform</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Understand Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
                Genetic
              </span>{' '}
              Compatibility
            </h1>

            <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl">
              GeneMatch analyzes genetic variant data from two individuals to evaluate inherited disease risk for potential offspring — using validated Mendelian inheritance principles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/analyze" className="btn-primary text-center text-base px-8 py-4">
                Begin Analysis →
              </Link>
              <Link to="/about" className="btn-secondary text-center text-base px-8 py-4">
                How It Works
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16">
              {STATS.map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-teal-400 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How GeneMatch Works</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              A three-step pipeline from raw genetic data to actionable risk insights
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-teal-500/30 to-transparent -translate-x-4 z-0" />
                )}
                <div className="card p-8 glow-border relative z-10 hover:border-teal-500/20 transition-all duration-300">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="text-teal-400 font-mono text-sm font-semibold mb-2">{step.num}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disease Database preview */}
      <section className="py-24 border-t border-white/5 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Comprehensive Disease{' '}
                <span className="text-teal-400">Database</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                GeneMatch screens for 12+ serious inherited conditions across autosomal recessive, autosomal dominant, and X-linked inheritance patterns — covering the most clinically significant genetic disorders.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 text-xs">✓</span>
                  Autosomal recessive disease pairs (Sickle Cell, CF, PKU...)
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 text-xs">✓</span>
                  X-linked conditions (Fragile X, Hemophilia A)
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 text-xs">✓</span>
                  Autosomal dominant conditions (Huntington's)
                </div>
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-400 text-sm font-mono">disease_database.scan()</span>
                <span className="text-teal-400 text-xs bg-teal-500/10 px-2 py-0.5 rounded">{visibleDiseases}/{DISEASES.length} loaded</span>
              </div>
              <div className="space-y-2">
                {DISEASES.slice(0, visibleDiseases).map((d, i) => (
                  <div key={d} className="flex items-center gap-3 p-2 bg-navy-800/60 rounded-lg"
                    style={{ animation: 'fadeUp 0.3s ease-out' }}>
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full flex-shrink-0"/>
                    <span className="text-sm text-slate-300 font-mono">{d}</span>
                    <span className="ml-auto text-xs text-teal-500 opacity-60">indexed</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Begin?</h2>
          <p className="text-slate-400 text-lg mb-8">
            Upload genetic variant files or use our demo profiles to explore GeneMatch's analysis capabilities instantly.
          </p>
          <Link to="/analyze" className="btn-primary text-lg px-10 py-4 inline-block">
            Start Free Analysis →
          </Link>
          <p className="mt-4 text-xs text-slate-600">
            No account required. Genetic data is never permanently stored.
          </p>
        </div>
      </section>
    </div>
  )
}
