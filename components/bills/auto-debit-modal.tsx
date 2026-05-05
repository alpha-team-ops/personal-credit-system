'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CreditCard, Wallet, Landmark, CheckCircle2, ShieldCheck, Settings } from 'lucide-react'
import { useToast } from '@/lib/toast-context'

const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'BCA Main Account', balance: 15000000, icon: Landmark, type: 'Bank' },
  { id: 'acc-2', name: 'GoPay Wallet', balance: 2500000, icon: Wallet, type: 'E-Wallet' },
  { id: 'acc-3', name: 'Bank Jago', balance: 8000000, icon: Landmark, type: 'Bank' },
]

interface AutoDebitModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AutoDebitModal({ isOpen, onClose }: AutoDebitModalProps) {
  const { addToast } = useToast()
  const [selectedAccount, setSelectedAccount] = useState('acc-1')
  const [paymentType, setPaymentType] = useState('full')
  const [loading, setLoading] = useState(false)

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      addToast({
        type: 'success',
        title: 'Auto-Debit Configured',
        description: 'Your monthly bill will be automatically paid from the selected account.',
        duration: 3000
      })
      onClose()
    }, 1500)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl rounded-[2.5rem] border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <DialogHeader className="mb-8">
          <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
            <Settings className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Auto-Debit Setup</DialogTitle>
          <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Configure automated monthly bill payments</DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          {/* Account Selection */}
          <div className="space-y-4">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Source Account</Label>
            <div className="grid grid-cols-1 gap-3">
              {MOCK_ACCOUNTS.map((acc) => {
                const Icon = acc.icon
                const isSelected = selectedAccount === acc.id
                return (
                  <div 
                    key={acc.id}
                    onClick={() => setSelectedAccount(acc.id)}
                    className={cn(
                      "p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 group",
                      isSelected 
                        ? "bg-blue-500/10 border-blue-500/30 ring-1 ring-blue-500/20 shadow-lg shadow-blue-500/5" 
                        : "bg-slate-50 dark:bg-slate-800/30 border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                    )}
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
                      isSelected ? "bg-blue-500 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-500 group-hover:text-blue-500"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className={cn(
                        "text-sm font-black tracking-tight",
                        isSelected ? "text-blue-500" : "text-slate-900 dark:text-slate-100"
                      )}>{acc.name}</p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{acc.type}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="h-4 w-4 text-blue-500" />}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Payment Type */}
          <div className="space-y-4">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Payment Amount</Label>
            <RadioGroup value={paymentType} onValueChange={setPaymentType} className="grid grid-cols-2 gap-4">
              <div className="relative">
                <RadioGroupItem value="full" id="full" className="peer sr-only" />
                <Label
                  htmlFor="full"
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-transparent p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 peer-data-[state=checked]:border-blue-500 peer-data-[state=checked]:bg-blue-500/5 cursor-pointer transition-all"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Pay Full</p>
                  <p className="text-[8px] font-bold text-slate-500 uppercase">Save Interest</p>
                </Label>
              </div>
              <div className="relative">
                <RadioGroupItem value="min" id="min" className="peer sr-only" />
                <Label
                  htmlFor="min"
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-transparent p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 peer-data-[state=checked]:border-blue-500 peer-data-[state=checked]:bg-blue-500/5 cursor-pointer transition-all"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Pay Minimum</p>
                  <p className="text-[8px] font-bold text-slate-500 uppercase">Keep Liquidity</p>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="pt-4 space-y-4">
             <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                <ShieldCheck className="h-4 w-4 text-blue-500 mt-0.5" />
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">
                  Encryption secured. Auto-debit will occur on the bill due date. You can cancel any time 24 hours before the due date.
                </p>
             </div>
             <Button 
              onClick={handleSave}
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20"
             >
                {loading ? 'Configuring...' : 'Activate Auto-Debit'}
             </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
