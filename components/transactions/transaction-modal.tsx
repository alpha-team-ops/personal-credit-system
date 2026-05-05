'use client'

import { useState } from 'react'
import { X, Plus, AlertCircle } from 'lucide-react'
import { cn, formatRupiah } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  creditLimit?: number
  currentUtilization?: number
}

export function TransactionModal({
  isOpen,
  onClose,
  onSubmit,
  creditLimit = 5000000,
  currentUtilization = 3000000,
}: TransactionModalProps) {
  const [formData, setFormData] = useState({
    description: '',
    amount: 0,
    type: 'debit',
    sourceAccount: 'Personal Credit Card',
    date: new Date().toISOString().split('T')[0],
    category: 'Lainnya',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const availableCredit = creditLimit - currentUtilization

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.description.trim()) {
      setError('Description is required')
      return
    }

    if (formData.amount <= 0) {
      setError('Amount must be greater than 0')
      return
    }

    // Check credit limit for debit transactions
    if (formData.type === 'debit' && formData.amount > availableCredit) {
      setError(
        `Exceeds available credit. Available: ${formatRupiah(availableCredit)}`
      )
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      onSubmit(formData)
      setFormData({
        description: '',
        amount: 0,
        type: 'debit',
        sourceAccount: 'Personal Credit Card',
        date: new Date().toISOString().split('T')[0],
        category: 'Lainnya',
        notes: '',
      })
      onClose()
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/50 light:bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          'relative w-full max-w-md rounded-xl shadow-2xl',
          'bg-gradient-to-br from-slate-800 to-slate-900',
          'dark:from-slate-800 dark:to-slate-900',
          'light:from-white light:to-slate-50',
          'border border-slate-200 dark:border-slate-700/50',
          'p-6 md:p-8'
        )}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1 hover:bg-slate-700/50 dark:hover:bg-slate-700/50 light:hover:bg-slate-200 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Plus className="w-6 h-6 text-emerald-500" />
            <h2 className="text-2xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              New Transaction
            </h2>
          </div>
          <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
            Record a new transaction to your account
          </p>
        </div>

        {/* Credit Info */}
        <div className="mb-6 p-4 rounded-lg bg-blue-500/10 dark:bg-blue-500/10 light:bg-blue-50 border border-blue-500/20 dark:border-blue-500/20 light:border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-blue-400 dark:text-blue-400 light:text-blue-600 mb-1">
                Available Credit
              </p>
              <p className="text-blue-300 dark:text-blue-300 light:text-blue-700">
                {formatRupiah(availableCredit)} / {formatRupiah(creditLimit)}
              </p>
              <div className="mt-2 w-full bg-blue-900/30 dark:bg-blue-900/30 light:bg-blue-100 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${((creditLimit - currentUtilization) / creditLimit) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Description
            </label>
            <Input
              type="text"
              placeholder="e.g., Grocery shopping at Supermarket"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Amount (Rp)
            </label>
            <Input
              type="number"
              placeholder="0"
              value={formData.amount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  amount: parseInt(e.target.value) || 0,
                })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
            >
              <option value="debit">Debit (Spending)</option>
              <option value="credit">Credit (Payment)</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Date
            </label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
            >
              <option value="Makanan">Makanan</option>
              <option value="Transport">Transport</option>
              <option value="Belanja">Belanja</option>
              <option value="Hiburan">Hiburan</option>
              <option value="Tagihan">Tagihan</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              placeholder="Add any additional notes..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className={cn(
                'w-full px-4 py-2 rounded-lg resize-none',
                'bg-slate-700/50 dark:bg-slate-700/50 light:bg-slate-100',
                'border border-slate-600/50 dark:border-slate-600/50 light:border-slate-300',
                'text-slate-100 dark:text-slate-100 light:text-slate-900',
                'focus:outline-none focus:ring-2 focus:ring-emerald-500'
              )}
              rows={3}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 dark:bg-red-500/10 light:bg-red-50 border border-red-500/20 dark:border-red-500/20 light:border-red-200">
              <p className="text-sm text-red-400 dark:text-red-400 light:text-red-600 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className={cn(
              'w-full mt-6 py-2.5 rounded-lg font-semibold transition-all',
              'bg-emerald-600 dark:bg-emerald-600 light:bg-emerald-600',
              'hover:bg-emerald-700 dark:hover:bg-emerald-700 light:hover:bg-emerald-700',
              'text-white',
              loading && 'opacity-50 cursor-not-allowed'
            )}
          >
            {loading ? 'Processing...' : 'Create Transaction'}
          </Button>
        </form>
      </div>
    </div>
  )
}
