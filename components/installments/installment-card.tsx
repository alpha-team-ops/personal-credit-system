'use client'

import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { 
  CreditCard, 
  Calendar, 
  Copy, 
  ChevronRight, 
  ExternalLink,
  ArrowRight
} from 'lucide-react'
import { useToast } from '@/lib/toast-context'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'

interface InstallmentCardProps {
  id: string
  name: string
  currentMonth: number
  totalMonths: number
  nextPaymentDate: Date
  nextPaymentAmount: number
  originalPrice: number
  remainingBalance: number
  interestRate: number
  interestType: 'Flat' | 'Effective'
  adminFee: number
  status: 'ON_TRACK' | 'AT_RISK' | 'OVERDUE'
}

export function InstallmentCard({
  id,
  name,
  currentMonth,
  totalMonths,
  nextPaymentDate,
  nextPaymentAmount,
  originalPrice,
  remainingBalance,
  interestRate,
  interestType,
  adminFee,
  status
}: InstallmentCardProps) {
  const { addToast } = useToast()
  const progress = (currentMonth / totalMonths) * 100
  const totalPaid = originalPrice - remainingBalance
  
  const handleCopyId = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(id)
    addToast({
      type: 'success',
      title: 'ID Copied',
      description: 'Installment ID copied to clipboard',
      duration: 2000
    })
  }

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-6 md:p-8 backdrop-blur-md transition-all duration-300 relative overflow-hidden group",
      "hover:border-emerald-500/30 active:scale-[0.99]"
    )}>
      <div className="flex flex-col gap-6 relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-emerald-500 transition-colors">
              <CreditCard className={ICON_SIZES.lg} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className={`${TYPOGRAPHY.h4} leading-none`}>{name}</h3>
                <div className={cn(
                  "flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[8px] font-black uppercase tracking-widest",
                  status === 'ON_TRACK' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                  status === 'AT_RISK' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                  "bg-red-500/10 text-red-500 border-red-500/20"
                )}>
                  {(status === 'ON_TRACK' || status === 'OVERDUE') && (
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full animate-pulse",
                      status === 'ON_TRACK' ? "bg-emerald-500" : "bg-red-500"
                    )} />
                  )}
                  {status.replace('_', ' ')}
                </div>
              </div>
              <button 
                onClick={handleCopyId}
                className={`${TYPOGRAPHY.caption} flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors`}
              >
                ID: {id} <Copy className={ICON_SIZES.xs} />
              </button>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-emerald-500">
            <ExternalLink className={ICON_SIZES.md} />
          </Button>
        </div>

        {/* Progress Bar (BESAR & JELAS) */}
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <p className={`${TYPOGRAPHY.label} tracking-[0.1em]`}>
              <span className="text-slate-900 dark:text-slate-100 font-black">{currentMonth}</span> / {totalMonths} Months Paid
            </p>
            <p className="text-sm font-black text-emerald-500 tabular-nums">{progress.toFixed(0)}%</p>
          </div>
          <div className="relative h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700/50">
             <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(16,185,129,0.3)]"
              style={{ width: `${progress}%` }}
             />
          </div>
        </div>

        {/* Detail Grid (3x2) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6 py-6 border-y border-slate-100 dark:border-slate-800/50">
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Remaining</p>
            <p className="text-sm font-black text-red-500 tabular-nums">{formatRupiah(remainingBalance)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Total Paid</p>
            <p className="text-sm font-black text-emerald-500 tabular-nums">{formatRupiah(totalPaid)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Installment</p>
            <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(nextPaymentAmount)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Original Price</p>
            <p className="text-xs font-bold text-slate-500 tabular-nums">{formatRupiah(originalPrice)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Interest ({interestType})</p>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{interestRate}%/mo</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Admin Fee</p>
            <p className="text-xs font-bold text-slate-500 tabular-nums">{formatRupiah(adminFee)}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">
              <Calendar className="h-3 w-3" />
              <span>Next Payment: <span className="text-slate-900 dark:text-slate-100">{formatDate(nextPaymentDate)}</span></span>
            </div>
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Month {currentMonth + 1} • {formatRupiah(nextPaymentAmount)}</p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button size="sm" variant="outline" className="h-10 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[9px] uppercase tracking-widest flex-1 sm:flex-none px-5 hover:bg-slate-50 dark:hover:bg-slate-800">
              Pay Off Early
            </Button>
            <Button size="sm" className="h-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[9px] uppercase tracking-widest flex-1 sm:flex-none px-6 shadow-lg shadow-emerald-500/20">
              PAY NOW
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
