import { useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import useAnalysisStore from '../context/analysisStore'

const DEMO_PROFILES = [
  { id: 'carrier-couple', label: 'Carrier Couple', desc: 'Both parents carry HBB + CFTR variants', risk: 'moderate' },
  { id: 'high-risk', label: 'High Risk Scenario', desc: 'Multiple shared high-severity variants', risk: 'high' },
  { id: 'low-risk', label: 'Low Risk Couple', desc: 'Minimal shared genetic risk factors', risk: 'low' },
]

const SAMPLE_CSV = `variantid,gene,chromosome,position,present,mutationType
rs334,HBB,11,5246696,true,SNV
rs113993960,CFTR,7,117548628,false,DEL
rs5030858,PAH,12,102844056,false,SNV
rs80338900,HEXA,15,72638466,false,SNV
rs76763715,GBA,1,155205634,false,SNV`

// Separate components per parent to avoid dynamic class issues with Tailwind JIT
function DropZoneA() {
  const { uploadFile, parentA } = useAnalysisStore()
  const onDrop = useCallback(files => { if (files[0]) uploadFile('A', files[0]) }, [uploadFile])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'text/csv': ['.csv'], 'text/plain': ['.vcf', '.txt'] },
    maxFiles: 1, maxSize: 10 * 1024 * 1024
  })

  return (
    <div className="card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
            <span className="text-sm font-bold text-teal-400">A</span>
          </div>
          <div>
            <h3 className="text-white font-semibold">Parent A</h3>
            <p className="text-slate-500 text-xs">Upload CSV or VCF file</p>
          </div>
        </div>
        {parentA.parsed && (
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-teal-400 rounded-full" />
            <span className="text-xs text-teal-400">{parentA.variantCount} variants</span>
          </div>
        )}
      </div>

      {/* Drop zone */}
      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 cursor-pointer transition-all duration-200 text-center
        ${parentA.status === 'ready'
          ? 'border-teal-500/50 bg-teal-500/5'
          : parentA.status === 'error'
            ? 'border-red-500/40 bg-red-500/5'
            : isDragActive
              ? 'border-teal-500/60 bg-teal-500/8'
              : 'border-white/10 hover:border-teal-500/40 hover:bg-teal-500/5'
        }`}>
        <input {...getInputProps()} />
        {parentA.status === 'uploading' ? (
          <>
            <div className="w-10 h-10 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Parsing genetic data...</p>
          </>
        ) : parentA.status === 'ready' ? (
          <>
            <div className="text-3xl mb-2">✓</div>
            <p className="font-medium text-teal-400 mb-1 text-sm truncate">{parentA.file?.name}</p>
            <p className="text-slate-500 text-xs">{parentA.variantCount} variants parsed</p>
            {parentA.carrierSummary && (
              <p className="text-slate-400 text-xs mt-1">{parentA.carrierSummary.carriersFound} carrier variant(s) detected</p>
            )}
            <p className="text-slate-600 text-xs mt-2">Drop new file to replace</p>
          </>
        ) : (
          <>
            <div className="text-3xl mb-3">🧬</div>
            <p className="text-slate-300 text-sm mb-1">{isDragActive ? 'Drop Parent A file here' : 'Drag & drop genetic file'}</p>
            <p className="text-slate-600 text-xs">CSV or VCF · Max 10MB</p>
          </>
        )}
      </div>

      {/* Carriers preview */}
      {parentA.carriersDetected && parentA.carriersDetected.length > 0 && (
        <div className="bg-teal-500/5 border border-teal-500/20 rounded-lg p-3">
          <p className="text-xs font-semibold text-teal-400 mb-2">Carriers detected:</p>
          <div className="space-y-1">
            {parentA.carriersDetected.slice(0, 4).map(c => (
              <div key={c.disease} className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-mono">{c.gene}</span>
                <span className={`text-xs ${c.severity === 'critical' ? 'text-red-400' : c.severity === 'high' ? 'text-orange-400' : 'text-amber-400'}`}>
                  {c.disease}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function DropZoneB() {
  const { uploadFile, parentB } = useAnalysisStore()
  const onDrop = useCallback(files => { if (files[0]) uploadFile('B', files[0]) }, [uploadFile])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'text/csv': ['.csv'], 'text/plain': ['.vcf', '.txt'] },
    maxFiles: 1, maxSize: 10 * 1024 * 1024
  })

  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <span className="text-sm font-bold text-blue-400">B</span>
          </div>
          <div>
            <h3 className="text-white font-semibold">Parent B</h3>
            <p className="text-slate-500 text-xs">Upload CSV or VCF file</p>
          </div>
        </div>
        {parentB.parsed && (
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-blue-400 rounded-full" />
            <span className="text-xs text-blue-400">{parentB.variantCount} variants</span>
          </div>
        )}
      </div>

      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 cursor-pointer transition-all duration-200 text-center
        ${parentB.status === 'ready'
          ? 'border-blue-500/50 bg-blue-500/5'
          : parentB.status === 'error'
            ? 'border-red-500/40 bg-red-500/5'
            : isDragActive
              ? 'border-blue-500/60 bg-blue-500/5'
              : 'border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5'
        }`}>
        <input {...getInputProps()} />
        {parentB.status === 'uploading' ? (
          <>
            <div className="w-10 h-10 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Parsing genetic data...</p>
          </>
        ) : parentB.status === 'ready' ? (
          <>
            <div className="text-3xl mb-2">✓</div>
            <p className="font-medium text-blue-400 mb-1 text-sm truncate">{parentB.file?.name}</p>
            <p className="text-slate-500 text-xs">{parentB.variantCount} variants parsed</p>
            {parentB.carrierSummary && (
              <p className="text-slate-400 text-xs mt-1">{parentB.carrierSummary.carriersFound} carrier variant(s) detected</p>
            )}
            <p className="text-slate-600 text-xs mt-2">Drop new file to replace</p>
          </>
        ) : (
          <>
            <div className="text-3xl mb-3">🧬</div>
            <p className="text-slate-300 text-sm mb-1">{isDragActive ? 'Drop Parent B file here' : 'Drag & drop genetic file'}</p>
            <p className="text-slate-600 text-xs">CSV or VCF · Max 10MB</p>
          </>
        )}
      </div>

      {parentB.carriersDetected && parentB.carriersDetected.length > 0 && (
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-3">
          <p className="text-xs font-semibold text-blue-400 mb-2">Carriers detected:</p>
          <div className="space-y-1">
            {parentB.carriersDetected.slice(0, 4).map(c => (
              <div key={c.disease} className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-mono">{c.gene}</span>
                <span className={`text-xs ${c.severity === 'critical' ? 'text-red-400' : c.severity === 'high' ? 'text-orange-400' : 'text-amber-400'}`}>
                  {c.disease}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function AnalyzePage() {
  const navigate = useNavigate()
  const { sessionId, parentA, parentB, isLoading, loadingMessage, error, step, createSession, loadDemoProfiles, runAnalysis, reset } = useAnalysisStore()

  useEffect(() => {
    reset()
    createSession()
  }, [])

  const bothReady = parentA.parsed && parentB.parsed

  const handleRunAnalysis = async () => {
    const report = await runAnalysis()
    if (report) navigate(`/results/${sessionId}`)
  }

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'sample-variants.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  // Analysis loading screen
  if (step === 2) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="relative w-24 h-24 mx-auto mb-8">
            <div className="absolute inset-0 border-2 border-teal-500/20 rounded-full animate-ping" />
            <div className="absolute inset-2 border-2 border-teal-500/30 rounded-full animate-ping" style={{ animationDelay: '0.3s' }} />
            <div className="absolute inset-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-2xl">🧬</div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Analyzing Genetic Data</h2>
          <p className="text-teal-400 font-mono text-sm">{loadingMessage}</p>
          <div className="mt-6 flex gap-1.5 justify-center">
            {[0,1,2,3,4].map(i => (
              <div key={i} className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-teal-400 text-sm font-mono mb-3">
          <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
          {sessionId ? `session: ${sessionId.slice(0, 8)}...` : 'initializing...'}
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Genetic Compatibility Analysis</h1>
        <p className="text-slate-400 text-lg">Upload variant files for both parents or select a demo scenario below.</p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-start gap-2">
          <span className="flex-shrink-0">⚠</span>
          <span>{error}</span>
        </div>
      )}

      {/* Demo profiles */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick start — demo scenarios</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {DEMO_PROFILES.map(profile => (
            <button key={profile.id} onClick={() => loadDemoProfiles(profile.id)}
              disabled={isLoading}
              className="text-left p-4 card hover:border-white/15 transition-all duration-200 group disabled:opacity-50">
              <div className="flex items-start justify-between mb-2">
                <span className="text-white text-sm font-medium group-hover:text-teal-400 transition-colors">
                  {profile.label}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ml-2 ${
                  profile.risk === 'high' ? 'badge-risk-high' :
                  profile.risk === 'moderate' ? 'badge-risk-moderate' : 'badge-risk-low'
                }`}>{profile.risk}</span>
              </div>
              <p className="text-slate-500 text-xs">{profile.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-px bg-white/5" />
        <span className="text-slate-600 text-xs">or upload your own files</span>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      {/* Upload panels */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <DropZoneA />
        <DropZoneB />
      </div>

      {/* CSV format reference */}
      <div className="mb-8 card p-5">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-1">Expected CSV Format</h3>
            <p className="text-slate-500 text-xs">Required columns: <span className="font-mono text-teal-400">variantid</span> and <span className="font-mono text-teal-400">gene</span></p>
          </div>
          <button onClick={downloadSample} className="btn-secondary text-xs px-4 py-2">
            ↓ Download Sample CSV
          </button>
        </div>
        <pre className="mt-4 text-xs text-teal-400/80 font-mono bg-navy-900/60 rounded-lg p-4 overflow-x-auto leading-relaxed">{`variantid,gene,chromosome,position,present,mutationType
rs334,HBB,11,5246696,true,SNV
rs113993960,CFTR,7,117548628,false,DEL
rs5030858,PAH,12,102844056,false,SNV`}</pre>
      </div>

      {/* Run button row */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-5">
          <div className={`flex items-center gap-2 text-sm transition-colors ${parentA.parsed ? 'text-teal-400' : 'text-slate-600'}`}>
            <span className={`w-3 h-3 rounded-full border-2 transition-all ${parentA.parsed ? 'bg-teal-400 border-teal-400' : 'border-slate-600'}`} />
            Parent A {parentA.parsed && '✓'}
          </div>
          <div className={`flex items-center gap-2 text-sm transition-colors ${parentB.parsed ? 'text-blue-400' : 'text-slate-600'}`}>
            <span className={`w-3 h-3 rounded-full border-2 transition-all ${parentB.parsed ? 'bg-blue-400 border-blue-400' : 'border-slate-600'}`} />
            Parent B {parentB.parsed && '✓'}
          </div>
        </div>
        <button onClick={handleRunAnalysis} disabled={!bothReady || isLoading}
          className="btn-primary px-10 py-4 text-base">
          {isLoading ? 'Processing...' : bothReady ? 'Run Compatibility Analysis →' : 'Upload both files to continue'}
        </button>
      </div>
    </div>
  )
}
