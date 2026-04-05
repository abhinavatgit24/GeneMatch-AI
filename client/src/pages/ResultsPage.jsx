import { useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import useAnalysisStore from '../context/analysisStore'
import { ResultsSkeleton } from '../components/ui/Skeleton'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const RISK_COLORS = {
  critical: '#ef4444',
  high:     '#f97316',
  moderate: '#f59e0b',
  low:      '#14b8a6',
  none:     '#475569'
}

function ScoreGauge({ score }) {
  const color = score >= 60 ? '#ef4444' : score >= 35 ? '#f97316' : score >= 15 ? '#f59e0b' : '#14b8a6'
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r="54" fill="none"
          stroke="rgba(255,255,255,0.05)" strokeWidth="10"/>
        <circle cx="60" cy="60" r="54" fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-white">{score}</span>
        <span className="text-slate-500 text-xs">/ 100</span>
      </div>
    </div>
  )
}

function RiskBadge({ level }) {
  const styles = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    high:     'bg-orange-500/20 text-orange-400 border-orange-500/30',
    moderate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    low:      'bg-teal-500/20 text-teal-400 border-teal-500/30',
    none:     'bg-slate-500/20 text-slate-400 border-slate-500/30'
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize
      ${styles[level] || styles.none}`}>
      {level}
    </span>
  )
}

function ParentStatusIcon({ status }) {
  if (status === 'carrier')  return <span className="text-amber-400 font-bold text-sm">Carrier</span>
  if (status === 'affected') return <span className="text-red-400 font-bold text-sm">Affected</span>
  return <span className="text-teal-400 text-sm">Clear</span>
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-navy-800 border border-white/10 rounded-xl p-3 text-xs shadow-xl">
      {label && <p className="text-white font-medium mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}%</p>
      ))}
    </div>
  )
}

export default function ResultsPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { report, isLoading, error, fetchResult } = useAnalysisStore()
  const reportRef = useRef()

  useEffect(() => {
    if (!report) fetchResult(sessionId)
  }, [sessionId])

  const handleDownloadPDF = async () => {
    const el = reportRef.current
    if (!el) return
    try {
      const canvas = await html2canvas(el, {
        backgroundColor: '#020818',
        scale: 1.5,
        useCORS: true,
        logging: false
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfW = pdf.internal.pageSize.getWidth()
      const pdfH = (canvas.height * pdfW) / canvas.width
      let yPos = 0
      const pageH = pdf.internal.pageSize.getHeight()
      while (yPos < pdfH) {
        if (yPos > 0) pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, -yPos, pdfW, pdfH)
        yPos += pageH
      }
      pdf.save(`GeneMatch-Report-${sessionId?.slice(0, 8)}.pdf`)
    } catch (e) {
      console.error('PDF export failed:', e)
    }
  }

  if (isLoading) return <ResultsSkeleton />

  if (error || !report) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-4xl mb-4">🧬</div>
          <h2 className="text-xl font-bold text-white mb-2">Report Not Found</h2>
          <p className="text-red-400 text-sm mb-6">{error || 'Unable to load this report.'}</p>
          <Link to="/analyze" className="btn-primary px-6 py-3 inline-block">
            Start New Analysis
          </Link>
        </div>
      </div>
    )
  }

  const {
    compatibilityScore, riskLabel, riskBreakdown,
    sharedRisks, allDiseaseRisks, summary, totalDiseasesChecked
  } = report

  const breakdownData = Object.entries(riskBreakdown || {})
    .filter(([k, v]) => k !== 'none' && v > 0)
    .map(([key, val]) => ({ name: key, value: val, color: RISK_COLORS[key] }))

  const sharedRiskChartData = (sharedRisks || []).slice(0, 6).map(r => ({
    name: r.diseaseName.length > 18 ? r.diseaseName.slice(0, 16) + '…' : r.diseaseName,
    Affected:   r.probabilities?.affected   || 0,
    Carrier:    r.probabilities?.carrier    || 0,
    Unaffected: r.probabilities?.unaffected || 0,
  }))

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Page Header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-teal-400 text-sm font-mono mb-2">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            Report · {sessionId?.slice(0, 8)}
          </div>
          <h1 className="text-3xl font-bold text-white">Compatibility Analysis Report</h1>
          <p className="text-slate-500 text-sm mt-1">
            {new Date(report.generatedAt).toLocaleString()} &nbsp;·&nbsp; {totalDiseasesChecked} diseases analyzed
          </p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button onClick={handleDownloadPDF}
            className="btn-secondary text-sm px-5 py-2.5 flex items-center gap-2">
            <span>↓</span> PDF Report
          </button>
          <Link to="/analyze" className="btn-primary text-sm px-5 py-2.5">
            New Analysis
          </Link>
        </div>
      </div>

      <div ref={reportRef} className="space-y-6">

        {/* ── Row 1: Score + Breakdown + Summary ── */}
        <div className="grid sm:grid-cols-3 gap-6">

          {/* Score gauge */}
          <div className="card p-6 text-center">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-5">Risk Score</p>
            <ScoreGauge score={compatibilityScore} />
            <div className="mt-5">
              <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold border ${
                riskLabel?.color === 'red'    ? 'bg-red-500/15 text-red-400 border-red-500/30' :
                riskLabel?.color === 'orange' ? 'bg-orange-500/15 text-orange-400 border-orange-500/30' :
                riskLabel?.color === 'amber'  ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' :
                                                'bg-teal-500/15 text-teal-400 border-teal-500/30'
              }`}>
                {riskLabel?.label}
              </span>
            </div>
          </div>

          {/* Risk breakdown */}
          <div className="card p-6">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-5">Risk Breakdown</p>
            <div className="space-y-3">
              {Object.entries(riskBreakdown || {}).map(([level, count]) => (
                <div key={level} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: RISK_COLORS[level] }} />
                  <span className="text-slate-400 text-sm capitalize flex-1">{level}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${(count / totalDiseasesChecked) * 100}%`,
                          backgroundColor: RISK_COLORS[level]
                        }} />
                    </div>
                    <span className="text-white text-sm font-mono w-4 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary card */}
          <div className="card p-6">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-5">Summary</p>
            <div className="space-y-3 mb-5">
              {[
                { label: 'Diseases checked', value: totalDiseasesChecked, color: 'text-white' },
                { label: 'Shared risk variants', value: summary?.sharedVariantCount || 0, color: 'text-white' },
                {
                  label: 'High / critical risks',
                  value: summary?.highRiskCount || 0,
                  color: (summary?.highRiskCount || 0) > 0 ? 'text-red-400' : 'text-teal-400'
                },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">{item.label}</span>
                  <span className={`font-mono font-semibold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className="p-3 bg-amber-500/8 border border-amber-500/20 rounded-lg">
              <p className="text-amber-400/90 text-xs leading-relaxed">{summary?.recommendation}</p>
            </div>
          </div>
        </div>

        {/* ── Row 2: Charts ── */}
        {(breakdownData.length > 0 || sharedRiskChartData.length > 0) && (
          <div className={`grid gap-6 ${sharedRiskChartData.length > 0 && breakdownData.length > 0 ? 'lg:grid-cols-2' : ''}`}>

            {breakdownData.length > 0 && (
              <div className="card p-6">
                <h3 className="text-white font-semibold mb-1">Risk Level Distribution</h3>
                <p className="text-slate-500 text-xs mb-5">All {totalDiseasesChecked} diseases by risk level</p>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={breakdownData} cx="50%" cy="50%"
                      innerRadius={65} outerRadius={95}
                      paddingAngle={3} dataKey="value" nameKey="name">
                      {breakdownData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      formatter={val => (
                        <span className="text-slate-400 text-xs capitalize">{val}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            {sharedRiskChartData.length > 0 && (
              <div className="card p-6">
                <h3 className="text-white font-semibold mb-1">Offspring Risk Probabilities</h3>
                <p className="text-slate-500 text-xs mb-5">Shared risk diseases — Mendelian breakdown</p>
                <ResponsiveContainer width="100%"
                  height={Math.max(240, sharedRiskChartData.length * 46)}>
                  <BarChart data={sharedRiskChartData} layout="vertical"
                    margin={{ left: 0, right: 30, top: 0, bottom: 0 }}>
                    <XAxis type="number" domain={[0, 100]}
                      tick={{ fill: '#64748b', fontSize: 10 }}
                      tickFormatter={v => `${v}%`} />
                    <YAxis type="category" dataKey="name" width={120}
                      tick={{ fill: '#94a3b8', fontSize: 10 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend formatter={val => (
                      <span className="text-slate-400 text-xs">{val}</span>
                    )} />
                    <Bar dataKey="Affected"   stackId="a" fill="#ef4444" fillOpacity={0.8} />
                    <Bar dataKey="Carrier"    stackId="a" fill="#f59e0b" fillOpacity={0.8} />
                    <Bar dataKey="Unaffected" stackId="a" fill="#14b8a6" fillOpacity={0.8}
                      radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* ── Row 3: Shared Risks Detail ── */}
        {sharedRisks && sharedRisks.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold">Shared Risk Variants</h3>
                <p className="text-slate-500 text-xs mt-0.5">
                  {sharedRisks.length} disease{sharedRisks.length !== 1 ? 's' : ''} where both parents carry relevant variants
                </p>
              </div>
              <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full">
                ⚠ Review Required
              </span>
            </div>

            <div className="divide-y divide-white/5">
              {sharedRisks.map(risk => (
                <div key={risk.diseaseId} className="px-6 py-6">
                  {/* Disease header */}
                  <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="text-white font-semibold text-lg">{risk.diseaseName}</h4>
                        <RiskBadge level={risk.riskLevel} />
                        <span className={`text-xs px-2 py-0.5 rounded border capitalize ${
                          risk.severity === 'critical' ? 'text-red-400 border-red-500/20 bg-red-500/8' :
                          risk.severity === 'high'     ? 'text-orange-400 border-orange-500/20 bg-orange-500/8' :
                                                         'text-amber-400 border-amber-500/20 bg-amber-500/8'
                        }`}>{risk.severity} severity</span>
                      </div>
                      <p className="text-slate-400 text-sm max-w-xl">{risk.affectedDescription}</p>
                    </div>

                    <div className="text-right text-xs font-mono space-y-1">
                      <div>Gene: <span className="text-teal-400 font-semibold">{risk.gene}</span></div>
                      <div className="text-slate-500">Chr {risk.chromosome}</div>
                      <div className="text-slate-500 capitalize">{risk.inheritance?.replace('_', ' ')}</div>
                    </div>
                  </div>

                  {/* Mendelian probability boxes */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {risk.probabilities?.affected !== undefined && (
                      <div className="bg-red-500/8 border border-red-500/20 rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-red-400 mb-0.5">
                          {risk.probabilities.affected}%
                        </div>
                        <div className="text-slate-500 text-xs">Child Affected</div>
                      </div>
                    )}
                    {risk.probabilities?.carrier !== undefined && (
                      <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-amber-400 mb-0.5">
                          {risk.probabilities.carrier}%
                        </div>
                        <div className="text-slate-500 text-xs">Child Carrier</div>
                      </div>
                    )}
                    {risk.probabilities?.unaffected !== undefined && (
                      <div className="bg-teal-500/8 border border-teal-500/20 rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-teal-400 mb-0.5">
                          {risk.probabilities.unaffected}%
                        </div>
                        <div className="text-slate-500 text-xs">Unaffected</div>
                      </div>
                    )}
                  </div>

                  {/* Parent status row */}
                  <div className="flex items-center gap-6 flex-wrap text-sm mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Parent A:</span>
                      <ParentStatusIcon status={risk.parentAStatus} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Parent B:</span>
                      <ParentStatusIcon status={risk.parentBStatus} />
                    </div>
                    <span className="text-slate-600 text-xs ml-auto">{risk.description}</span>
                  </div>

                  {/* Management */}
                  {risk.management && (
                    <div className="mt-3 flex items-start gap-2 p-3 bg-navy-900/60 rounded-lg border border-white/5">
                      <span className="text-teal-400 text-xs font-semibold flex-shrink-0 mt-0.5">Mgmt:</span>
                      <span className="text-slate-400 text-xs leading-relaxed">{risk.management}</span>
                    </div>
                  )}

                  {/* Frequency */}
                  {risk.affectedFrequency && (
                    <p className="text-slate-600 text-xs mt-2">
                      Population frequency: {risk.affectedFrequency}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Row 4: Full Screening Table ── */}
        <div className="card overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5">
            <h3 className="text-white font-semibold">Complete Screening Panel</h3>
            <p className="text-slate-500 text-xs mt-0.5">
              All {totalDiseasesChecked} diseases · <span className="text-amber-400">●</span> = shared risk
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Disease', 'Gene', 'Inheritance', 'Parent A', 'Parent B', 'Risk', 'Affected %'].map(h => (
                    <th key={h} className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider
                      text-slate-500 ${h === 'Affected %' ? 'text-right' : h === 'Parent A' || h === 'Parent B' ? 'text-center' : 'text-left'}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(allDiseaseRisks || []).map(risk => (
                  <tr key={risk.diseaseId}
                    className={`transition-colors hover:bg-white/[0.02] ${risk.isSharedRisk ? 'bg-amber-500/[0.03]' : ''}`}>

                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {risk.isSharedRisk && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                        )}
                        <span className="text-slate-200 text-sm">{risk.diseaseName}</span>
                      </div>
                    </td>

                    <td className="px-5 py-3">
                      <span className="font-mono text-teal-400 text-xs bg-teal-500/8
                        border border-teal-500/20 px-2 py-0.5 rounded">
                        {risk.gene}
                      </span>
                    </td>

                    <td className="px-5 py-3 text-slate-500 text-xs capitalize">
                      {risk.inheritance?.replace(/_/g, ' ')}
                    </td>

                    <td className="px-5 py-3 text-center">
                      <ParentStatusIcon status={risk.parentAStatus} />
                    </td>

                    <td className="px-5 py-3 text-center">
                      <ParentStatusIcon status={risk.parentBStatus} />
                    </td>

                    <td className="px-5 py-3">
                      <RiskBadge level={risk.riskLevel} />
                    </td>

                    <td className="px-5 py-3 text-right">
                      <span className={`font-mono text-sm font-semibold
                        ${(risk.probabilities?.affected || 0) >= 25 ? 'text-red-400' :
                          (risk.probabilities?.affected || 0) > 0  ? 'text-amber-400' :
                                                                      'text-slate-600'}`}>
                        {risk.probabilities?.affected ?? 0}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Disclaimer ── */}
        <div className="card p-6 border border-amber-500/15 bg-amber-500/[0.03]">
          <div className="flex items-start gap-3">
            <span className="text-amber-400 text-lg flex-shrink-0">⚠</span>
            <div>
              <h4 className="text-amber-400 font-semibold mb-2 text-sm">Medical Disclaimer</h4>
              <p className="text-amber-400/60 text-xs leading-relaxed">
                This report is generated for educational and demonstration purposes only. It does not constitute medical advice, diagnosis, or treatment. The variant database is simplified and not clinically validated. Genetic risk involves many factors beyond single-gene variants analyzed here. All reproductive and medical decisions must be made in consultation with board-certified genetic counselors, medical geneticists, and licensed healthcare professionals.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
