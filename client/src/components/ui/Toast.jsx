import { useState, useEffect, useCallback } from 'react'
import { create } from 'zustand'

// Toast store
export const useToastStore = create((set) => ({
  toasts: [],
  add: (toast) => set(state => ({
    toasts: [...state.toasts, { id: Date.now(), ...toast }]
  })),
  remove: (id) => set(state => ({
    toasts: state.toasts.filter(t => t.id !== id)
  }))
}))

// Hook for easy usage
export function useToast() {
  const { add } = useToastStore()
  return {
    success: (msg) => add({ type: 'success', message: msg }),
    error: (msg) => add({ type: 'error', message: msg }),
    info: (msg) => add({ type: 'info', message: msg }),
    warning: (msg) => add({ type: 'warning', message: msg }),
  }
}

function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 4000)
    return () => clearTimeout(timer)
  }, [toast.id])

  const styles = {
    success: 'bg-teal-500/15 border-teal-500/30 text-teal-300',
    error:   'bg-red-500/15 border-red-500/30 text-red-300',
    info:    'bg-blue-500/15 border-blue-500/30 text-blue-300',
    warning: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
  }

  const icons = { success: '✓', error: '✗', info: 'ℹ', warning: '⚠' }

  return (
    <div className={`flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm
      shadow-2xl text-sm font-medium max-w-sm w-full animate-fade-up
      ${styles[toast.type] || styles.info}`}>
      <span className="flex-shrink-0 mt-0.5">{icons[toast.type]}</span>
      <span className="flex-1 leading-relaxed">{toast.message}</span>
      <button onClick={() => onRemove(toast.id)}
        className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity ml-2">
        ×
      </button>
    </div>
  )
}

// Mount this once in App.jsx
export function ToastContainer() {
  const { toasts, remove } = useToastStore()
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map(toast => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onRemove={remove} />
        </div>
      ))}
    </div>
  )
}
