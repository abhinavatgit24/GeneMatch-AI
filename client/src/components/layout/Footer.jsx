import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold text-white">
                Gene<span className="text-teal-400">Match</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Genetic compatibility analysis for educational purposes. Demonstrates Mendelian inheritance principles using variant data.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Navigation</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/analyze', label: 'Run Analysis' },
                { to: '/about', label: 'How It Works' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-500 hover:text-teal-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Data Sources</h4>
            <div className="flex flex-wrap gap-2 inline-flex w-[380px]">
  {[
    'Curated genomic datasets',
    'Clinical risk interpretation models',
    'Public hereditary disease databases',
    'Clinical hereditary disorder references',
    'Biomedical genomics research archives'
    
  ].map((tech, index) => (
    <span
      key={tech}
      className={`text-xs bg-white/5 border border-white/10 text-slate-400 px-2.5 py-1 rounded-full
  ${index === 0 ? 'after:block after:w-full after:content-[""]' : ''}
`}
    >
      {tech}
    </span>
  ))}
</div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} GeneMatch. Built as an academic demonstration project.
          </p>
          <p className="text-xs text-amber-500/60 text-center">
            ⚠ Not a clinical tool. For educational use only. Consult certified genetic counselors for medical decisions.
          </p>
        </div>
      </div>
    </footer>
  )
}
