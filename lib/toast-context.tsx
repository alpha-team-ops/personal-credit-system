'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Date.now().toString()
    setToasts((prev) => [...prev, { ...toast, id }])

    if (toast.duration !== Infinity) {
      const duration = toast.duration || 4000
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

interface ToastContainerProps {
  toasts: Toast[]
  onRemove: (id: string) => void
}

function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 z-[9999] space-y-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  )
}

interface ToastItemProps {
  toast: Toast
  onRemove: (id: string) => void
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />
      case 'error':
        return <AlertCircle className="w-5 h-5" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />
      case 'info':
        return <Info className="w-5 h-5" />
    }
  }

  const getColor = (type: ToastType) => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-emerald-900/80 dark:bg-emerald-900/80 light:bg-emerald-50 border-emerald-700/50 dark:border-emerald-700/50 light:border-emerald-200',
          icon: 'text-emerald-500',
          title: 'text-emerald-100 dark:text-emerald-100 light:text-emerald-900',
          description: 'text-emerald-200/70 dark:text-emerald-200/70 light:text-emerald-700/70',
        }
      case 'error':
        return {
          container: 'bg-red-900/80 dark:bg-red-900/80 light:bg-red-50 border-red-700/50 dark:border-red-700/50 light:border-red-200',
          icon: 'text-red-500',
          title: 'text-red-100 dark:text-red-100 light:text-red-900',
          description: 'text-red-200/70 dark:text-red-200/70 light:text-red-700/70',
        }
      case 'warning':
        return {
          container: 'bg-yellow-900/80 dark:bg-yellow-900/80 light:bg-yellow-50 border-yellow-700/50 dark:border-yellow-700/50 light:border-yellow-200',
          icon: 'text-yellow-500',
          title: 'text-yellow-100 dark:text-yellow-100 light:text-yellow-900',
          description: 'text-yellow-200/70 dark:text-yellow-200/70 light:text-yellow-700/70',
        }
      case 'info':
        return {
          container: 'bg-blue-900/80 dark:bg-blue-900/80 light:bg-blue-50 border-blue-700/50 dark:border-blue-700/50 light:border-blue-200',
          icon: 'text-blue-500',
          title: 'text-blue-100 dark:text-blue-100 light:text-blue-900',
          description: 'text-blue-200/70 dark:text-blue-200/70 light:text-blue-700/70',
        }
    }
  }

  const colors = getColor(toast.type)

  return (
    <div
      className={cn(
        'min-w-80 rounded-lg backdrop-blur-md border p-4 flex items-start gap-3',
        'animate-in fade-in slide-in-from-right-4 duration-300',
        colors.container
      )}
    >
      <div className={cn('flex-shrink-0 mt-0.5', colors.icon)}>
        {getIcon(toast.type)}
      </div>

      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold', colors.title)}>
          {toast.title}
        </p>
        {toast.description && (
          <p className={cn('text-sm mt-1', colors.description)}>
            {toast.description}
          </p>
        )}
      </div>

      <button
        onClick={() => onRemove(toast.id)}
        className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors"
      >
        <X className="w-4 h-4 opacity-70 hover:opacity-100" />
      </button>
    </div>
  )
}
