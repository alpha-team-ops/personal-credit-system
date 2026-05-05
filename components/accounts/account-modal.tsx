'use client'

import { useState } from 'react'
import { X, Building2, Smartphone, Banknote, Globe, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface AccountModalProps {
  isOpen: boolean
  mode: 'add' | 'updateBalance'
  onClose: () => void
  onSubmit: (data: any) => void
  currentAccount?: any
}

const ACCOUNT_TYPES = [
  { id: 'bank', label: 'Bank Account', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'ewallet', label: 'E-Wallet', icon: Smartphone, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 'cash', label: 'Physical Cash', icon: Banknote, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'virtual', label: 'Virtual Account', icon: Globe, color: 'text-purple-500', bg: 'bg-purple-500/10' },
]

export function AccountModal({
  isOpen,
  mode,
  onClose,
  onSubmit,
  currentAccount,
}: AccountModalProps) {
  const [formData, setFormData] = useState({
    name: currentAccount?.name || '',
    type: currentAccount?.type || 'bank',
    initialBalance: currentAccount?.balance || 0,
    accountNumber: '',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name) newErrors.name = 'Account name is required'
    if (formData.initialBalance < 0) newErrors.initialBalance = 'Balance cannot be negative'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      onSubmit(formData)
      setFormData({ name: '', type: 'bank', initialBalance: 0, accountNumber: '', notes: '' })
      onClose()
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          'relative w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden',
          'bg-slate-900 border border-slate-800 dark:bg-slate-900 dark:border-slate-800 light:bg-white ',
          'flex flex-col max-h-[90vh]'
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 dark:border-slate-800 light:border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-100 dark:text-slate-100 light:text-slate-900 uppercase tracking-tight">
              {mode === 'add' ? 'Connect New Account' : 'Update Account'}
            </h2>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
              {mode === 'add' ? 'Bank, e-wallet, or physical cash' : 'Modify account settings'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 dark:hover:bg-slate-800 light:hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <form id="account-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Account Type Selection */}
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">
                Account Type
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {ACCOUNT_TYPES.map((type) => {
                  const Icon = type.icon
                  const isSelected = formData.type === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, type: type.id })}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 gap-3",
                        isSelected
                          ? "border-emerald-500 bg-emerald-500/5 text-emerald-500"
                          : "border-slate-800 dark:border-slate-800 light:border-slate-100 bg-transparent text-slate-500 hover:border-slate-700"
                      )}
                    >
                      <div className={cn(
                        "p-2.5 rounded-xl transition-colors",
                        isSelected ? "bg-emerald-500 text-white" : cn(type.bg, type.color)
                      )}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tight leading-tight">{type.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Account Name */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Account Name
                </label>
                <Input
                  placeholder="e.g. Mandiri Savings, ShopeePay"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={cn(
                    "h-11 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent",
                    errors.name && "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {errors.name && <p className="text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.name}</p>}
              </div>

              {/* Account Number */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Account Number (Optional)
                </label>
                <Input
                  placeholder="Last 4 digits"
                  maxLength={4}
                  value={formData.accountNumber}
                  onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value.replace(/\D/g, '') })}
                  className="h-11 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent"
                />
              </div>

              {/* Initial Balance */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Opening Balance (Rp)
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.initialBalance}
                  onChange={(e) => setFormData({ ...formData, initialBalance: Number(e.target.value) })}
                  className="h-11 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent"
                />
              </div>

              {/* Notes */}
              <div className="space-y-2 md:col-span-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Notes (Optional)
                </label>
                <Textarea
                  placeholder="Additional details about this account..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent min-h-[80px]"
                />
              </div>
            </div>

            {/* Info Box */}
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-start gap-3">
              <Info className="w-4 h-4 text-emerald-500 mt-0.5" />
              <p className="text-[10px] font-medium text-emerald-600/80 leading-relaxed uppercase tracking-tight">
                Your data is encrypted and securely stored. We never store full account numbers or sensitive banking credentials.
              </p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-100 flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-11 rounded-xl border-slate-800 dark:border-slate-800  text-slate-500 font-black text-[10px] uppercase tracking-widest px-8"
          >
            Cancel
          </Button>
          <Button
            form="account-form"
            type="submit"
            disabled={loading}
            className="h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-emerald-500/20"
          >
            {loading ? 'Connecting...' : 'Connect Account'}
          </Button>
        </div>
      </div>
    </div>
  )
}
