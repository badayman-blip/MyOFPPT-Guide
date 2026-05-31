import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'

const ToastContext = createContext({ showToast: () => {} })

export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => setToasts((prev) => prev.filter((toast) => toast.id !== id)), 2800)
  }, [])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="fixed left-4 top-4 z-50 space-y-3">
        {toasts.map((toast) => (
          <div key={toast.id} className="glass flex items-center gap-3 rounded-2xl border border-white/70 px-4 py-3 shadow-soft">
            {toast.type === 'success' ? <CheckCircle2 className="text-emerald-500" size={18} /> : <XCircle className="text-rose-500" size={18} />}
            <span className="text-sm font-semibold text-brand-800">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
