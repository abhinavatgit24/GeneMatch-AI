import { Link } from 'react-router-dom'

const INHERITANCE_TYPES = [
  {
    type: 'Autosomal Recessive',
    color: 'teal',
    icon: '🔵',
    desc: 'Both parents must carry the variant for a child to be at risk. Single carriers are unaffected.',
    example: 'Sickle Cell Anemia, Cystic Fibrosis, PKU, Tay-Sachs, Beta-Thalassemia',
    punnett: [
      ['', 'A (normal)', 'a (variant)'],
      ['A (normal)', 'AA — Unaffected', 'Aa — Carrier'],
      ['a (variant)', 'Aa — Carrier', 'aa — Affected'],
    ],
    probs: ['25% affected', '50% carrier', '25% unaffected']
  },
  {
    type: 'Autosomal Dominant',
    color: 'orange',
    icon: '🟠',
    desc: 'A single copy of the variant is enough to cause the condition. One affected parent passes risk directly.',
    example: "Huntington's Disease, Marfan Syndrome, BRCA1/2",
    punnett: [
      ['', 'D (variant)', 'd (normal)'],
      ['d (normal)', 'Dd — Affected', 'dd — Unaffected'],
      ['d (normal)', 'Dd — Affected', 'dd — Unaffected'],
    ],
    probs: ['50% affected', '0% carrier', '50% unaffected']
  },
  {
    type: 'X-Linked',
    color: 'purple',
    icon: '🟣',
    desc: 'Variants on the X chromosome. Males are more commonly affected since they only have one X chromosome.',
    example: 'Fragile X Syndrome, Hemophilia A, Duchenne Muscular Dystrophy',
    punnett: null,
    probs: ['50% sons affected', '50% daughters are carriers']
  }
]

const GLOSSARY = [
  { term: 'Variant (SNP)', def: 'A specific location in DNA where the sequence differs from the reference genome.' },
  { term: 'Carrier', def: 'A person who has one copy of a recessive variant but shows no symptoms. Can pass the variant to offspring.' },
  { term: 'Allele', def: 'One of two or more versions of a gene at a specific location in the genome.' },
  { term: 'Autosomal', def: 'Relating to any chromosome that is not a sex chromosome (X or Y).' },
  { term: 'Mendelian Inheritance', def: 'Patterns of inheritance that follow Gregor Mendel\'s laws of segregation and independent assortment.' },
  { term: 'Punnett Square', def: 'A diagram that predicts the probability of offspring inheriting specific allele combinations.' },
  { term: 'VCF File', def: 'Variant Call Format — a standard file format for storing gene sequence variations.' },
  { term: 'Genotype', def: 'The genetic makeup of an organism, specifically the alleles at a given locus.' },
]

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">About GeneMatch</h1>
        <p className="text-slate-400 text-lg leading-relaxed">
          GeneMatch is an educational platform that demonstrates how genetic compatibility analysis works — using computational variant analysis and Mendelian inheritance principles.
        </p>
      </div>

      {/* What it does */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6">How the Analysis Works</h2>
        <div className="space-y-4 text-slate-400 leading-relaxed">
          <p>
            Every person carries ~3–4 pathogenic recessive variants on average. When two people plan to have children, understanding which variants they share is valuable information for family planning.
          </p>
          <p>
            GeneMatch accepts genetic variant files (CSV or VCF format) from two parents, parses them against a curated disease database, detects carrier status for each parent, and applies Mendelian inheritance rules to calculate offspring risk probabilities.
          </p>
          <p>
            The system checks for <strong className="text-white">autosomal recessive</strong> conditions (where both parents being carriers creates 25% risk), <strong className="text-white">autosomal dominant</strong> conditions, and <strong className="text-white">X-linked</strong> conditions with different male/female inheritance patterns.
          </p>
        </div>
      </section>

      {/* Inheritance types */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-8">Inheritance Patterns</h2>
        <div className="space-y-8">
          {INHERITANCE_TYPES.map(type => (
            <div key={type.type} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{type.icon}</span>
                <h3 className="text-xl font-bold text-white">{type.type}</h3>
              </div>
              <p className="text-slate-400 mb-4 leading-relaxed">{type.desc}</p>

              {type.punnett && (
                <div className="overflow-x-auto mb-4">
                  <table className="text-sm border-collapse">
                    {type.punnett.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} className={`border border-white/10 px-4 py-2 min-w-[140px] text-sm
                            ${i === 0 || j === 0 ? 'bg-navy-700/40 text-slate-400 font-medium' :
                              cell.includes('Affected') ? 'bg-red-500/10 text-red-400' :
                              cell.includes('Carrier') ? 'bg-amber-500/10 text-amber-400' :
                              'bg-teal-500/10 text-teal-400'}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </table>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {type.probs.map(p => (
                  <span key={p} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-slate-300">
                    {p}
                  </span>
                ))}
              </div>

              <div className="mt-3 text-xs text-slate-600">
                Examples: {type.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Glossary */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6">Glossary</h2>
        <div className="divide-y divide-white/5 card overflow-hidden">
          {GLOSSARY.map(item => (
            <div key={item.term} className="px-6 py-4">
              <span className="text-teal-400 font-semibold text-sm font-mono">{item.term}</span>
              <p className="text-slate-400 text-sm mt-1">{item.def}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6">Technical Architecture</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { layer: 'Frontend', tech: 'React 18 + Vite + Tailwind CSS', color: 'teal' },
            { layer: 'State Management', tech: 'Zustand', color: 'blue' },
            { layer: 'Charts', tech: 'Recharts', color: 'purple' },
            { layer: 'Backend', tech: 'Node.js + Express', color: 'green' },
            { layer: 'Database', tech: 'MongoDB + Mongoose', color: 'amber' },
            { layer: 'Analysis Engine', tech: 'Custom Mendelian Logic (Node.js)', color: 'teal' },
          ].map(item => (
            <div key={item.layer} className="card p-4 flex items-center gap-4">
              <div className={`w-2 h-8 rounded-full ${
                item.color === 'teal' ? 'bg-teal-400' :
                item.color === 'blue' ? 'bg-blue-400' :
                item.color === 'purple' ? 'bg-purple-400' :
                item.color === 'green' ? 'bg-green-400' : 'bg-amber-400'
              }`}/>
              <div>
                <p className="text-slate-400 text-xs">{item.layer}</p>
                <p className="text-white text-sm font-medium">{item.tech}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="card p-6 border-amber-500/20 bg-amber-500/5">
        <h3 className="text-amber-400 font-bold mb-3">⚠ Important Medical Disclaimer</h3>
        <div className="text-amber-400/70 text-sm space-y-2 leading-relaxed">
          <p>GeneMatch is an educational demonstration platform only. It is <strong className="text-amber-400">NOT a clinical diagnostic tool</strong> and should never be used as the basis for medical decisions.</p>
          <p>The disease database is simplified for demonstration. Real genetic testing requires board-certified laboratory analysis and interpretation by licensed genetic counselors and medical geneticists.</p>
          <p>If you have genuine concerns about inherited genetic conditions, consult a certified genetic counselor or your healthcare provider.</p>
        </div>
      </section>

      <div className="mt-10 text-center">
        <Link to="/analyze" className="btn-primary px-8 py-4 text-base">
          Try the Analysis →
        </Link>
      </div>
    </div>
  )
}
