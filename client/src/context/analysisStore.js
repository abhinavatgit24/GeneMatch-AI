import { create } from 'zustand'
import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

const EMPTY_PARENT = {
  file: null, status: null,
  carrierSummary: null, carriersDetected: [],
  variantCount: 0, parsed: false
}

const useAnalysisStore = create((set, get) => ({
  sessionId: null,
  parentA: { ...EMPTY_PARENT },
  parentB: { ...EMPTY_PARENT },
  report: null,
  isLoading: false,
  loadingMessage: '',
  error: null,
  step: 1,

  createSession: async () => {
    set({ isLoading: true, error: null, loadingMessage: 'Initializing secure session...' })
    try {
      const { data } = await api.post('/analysis/session')
      set({ sessionId: data.sessionId, isLoading: false, loadingMessage: '' })
      return data.sessionId
    } catch (err) {
      const msg = 'Failed to connect to server. Make sure the backend is running on port 5000.'
      set({ error: msg, isLoading: false })
    }
  },

  uploadFile: async (parentLabel, file) => {
    const parentKey = `parent${parentLabel}`
    set(state => ({
      [parentKey]: { ...state[parentKey], file, status: 'uploading' },
      error: null
    }))
    try {
      const sessionId = get().sessionId
      if (!sessionId) throw new Error('No active session. Please refresh the page.')
      const formData = new FormData()
      formData.append('file', file)
      const { data } = await api.post(
        `/analysis/upload/${sessionId}/${parentLabel}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      )
      set(state => ({
        [parentKey]: {
          ...state[parentKey],
          status: 'ready', parsed: true,
          carrierSummary: data.data.carrierSummary,
          carriersDetected: data.data.carriersDetected || [],
          variantCount: data.data.variantCount || 0
        }
      }))
      return data
    } catch (err) {
      const msg = err.response?.data?.message
        || `Failed to parse Parent ${parentLabel} file. Check CSV columns: variantid, gene are required.`
      set(state => ({
        [parentKey]: { ...state[parentKey], status: 'error' },
        error: msg
      }))
      return null
    }
  },

  loadDemoProfiles: async (profileName) => {
    set({ isLoading: true, loadingMessage: 'Loading demo genetic profiles...', error: null })
    try {
      const sessionId = get().sessionId
      if (!sessionId) throw new Error('No active session.')
      await api.post(`/analysis/demo/${sessionId}`, { profileName })

      const countMap = { 'carrier-couple': 5, 'high-risk': 5, 'low-risk': 4 }
      const carriersMap = {
        'carrier-couple': [
          { gene: 'HBB', disease: 'Sickle Cell Anemia', severity: 'high' },
          { gene: 'CFTR', disease: 'Cystic Fibrosis', severity: 'high' },
        ],
        'high-risk': [
          { gene: 'HBB', disease: 'Sickle Cell Anemia', severity: 'high' },
          { gene: 'CFTR', disease: 'Cystic Fibrosis', severity: 'high' },
          { gene: 'HEXA', disease: 'Tay-Sachs Disease', severity: 'critical' },
          { gene: 'SMN1', disease: 'Spinal Muscular Atrophy', severity: 'critical' },
        ],
        'low-risk': [
          { gene: 'PAH', disease: 'Phenylketonuria (PKU)', severity: 'moderate' },
        ]
      }
      const carriers = carriersMap[profileName] || []
      const count = countMap[profileName] || 5

      const parentData = {
        file: { name: `demo-${profileName}.csv` },
        status: 'ready', parsed: true,
        variantCount: count,
        carriersDetected: carriers,
        carrierSummary: {
          totalChecked: 12,
          carriersFound: carriers.length,
          affectedFound: 0,
          clearCount: 12 - carriers.length,
          carrierGenes: carriers.map(c => c.gene)
        }
      }
      set({ parentA: { ...parentData }, parentB: { ...parentData }, isLoading: false, loadingMessage: '' })
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Failed to load demo profiles.',
        isLoading: false
      })
    }
  },

  runAnalysis: async () => {
    set({ isLoading: true, loadingMessage: 'Running genetic compatibility analysis...', step: 2, error: null })
    try {
      const sessionId = get().sessionId

      await new Promise(r => setTimeout(r, 900))
      set({ loadingMessage: 'Detecting carrier variants...' })
      await new Promise(r => setTimeout(r, 700))
      set({ loadingMessage: 'Applying Mendelian inheritance rules...' })
      await new Promise(r => setTimeout(r, 600))
      set({ loadingMessage: 'Generating risk report...' })
      await new Promise(r => setTimeout(r, 400))

      const { data } = await api.post(`/analysis/run/${sessionId}`)
      set({ report: data.report, isLoading: false, loadingMessage: '', step: 3 })
      return data.report
    } catch (err) {
      const msg = err.response?.data?.message || 'Analysis failed. Please try again.'
      set({ error: msg, isLoading: false, step: 1 })
      return null
    }
  },

  fetchResult: async (sid) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.get(`/analysis/result/${sid}`)
      set({ sessionId: sid, report: data.report, isLoading: false, step: 3 })
    } catch (err) {
      set({
        error: 'Report not found or session has expired (sessions last 24 hours).',
        isLoading: false
      })
    }
  },

  reset: () => set({
    sessionId: null,
    parentA: { ...EMPTY_PARENT },
    parentB: { ...EMPTY_PARENT },
    report: null, isLoading: false, loadingMessage: '', error: null, step: 1
  })
}))

export default useAnalysisStore
