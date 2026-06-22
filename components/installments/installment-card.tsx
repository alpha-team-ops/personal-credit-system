'use client'

import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { 
  CreditCard, 
  Calendar, 
  Copy, 
  ExternalLink,
} from 'lucide-react'
import { useToast } from '@/lib/toast-context'
import { typography, iconSizes } from '@/lib/design-tokens'
import { CardWrapper, CardHeader, CardContent, CardFooter } from '@/components/ui/card-wrapper'
import { CardTitle, CardValue, CardLabel, CardBadge, CardGrid, CardStat } from '@/components/cards/card-title'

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
  
  const getStatusVariant = () => {
    if (status === 'ON_TRACK') return 'success'
    if (status === 'AT_RISK') return 'warning'
    return 'error'
  }

  const handleCopyId = () => {
    navigator.clipboard.writeText(id)
    addToast({
      type: 'success',
      title: 'ID Copied',
      description: 'Installment ID copied to clipboard',
      duration: 2000
    })
  }

  return (
    <CardWrapper interactive variant="elevated" className="p-6 md:p-8 relative overflow-hidden group flex flex-col">
      <CardHeader border className="mb-6">
        <CardTitle icon={
          <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            <CreditCard className={iconSizes.lg} />
          </div>
        }>
          {name}
          <button 
            onClick={handleCopyId}
            className="block text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 font-normal mt-1 flex items-center gap-1.5"
          >
            ID: {id} <Copy className={iconSizes.xs} />
          </button>
        </CardTitle>
        <div className="flex items-center gap-2">
          <CardBadge variant={getStatusVariant()} animated={status !== 'ON_TRACK'}>
            {status.replace('_', ' ')}
          </CardBadge>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400">
            <ExternalLink className={iconSizes.md} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="mb-8 space-y-6">
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <CardLabel>{currentMonth} / {totalMonths} Months Paid</CardLabel>
            <CardValue size="md" color="success">{progress.toFixed(0)}%</CardValue>
          </div>
          <div className="relative h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-700/30">
            <div 
              className="h-full bg-emerald-600 transition-all duration-1000 ease-out shadow-lg shadow-emerald-500/20"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4 border-t border-b border-slate-100/50 dark:border-slate-700/30">
          <CardStat 
            label="Remaining" 
            value={formatRupiah(remainingBalance)} 
          />
          <CardStat 
            label="Total Paid" 
            value={formatRupiah(totalPaid)} 
          />
          <CardStat 
            label="Installment" 
            value={formatRupiah(nextPaymentAmount)} 
          />
          <CardStat 
            label="Original Price" 
            value={formatRupiah(originalPrice)} 
          />
          <CardStat 
            label={`Interest (${interestType})`} 
            value={`${interestRate}%/mo`} 
          />
          <CardStat 
            label="Admin Fee" 
            value={formatRupiah(adminFee)} 
          />
        </div>
      </CardContent>

      <CardFooter border className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>Next Payment</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">
            {formatDate(nextPaymentDate)}
          </p>
          <p className="text-[9px] text-slate-500 dark:text-slate-400">
            Month {currentMonth + 1} • {formatRupiah(nextPaymentAmount)}
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button size="sm" variant="outline" className="h-10 rounded-lg border-slate-200 dark:border-slate-700 font-bold text-[9px] uppercase tracking-widest flex-1 sm:flex-none px-4 hover:bg-slate-50 dark:hover:bg-slate-800">
            Pay Early
          </Button>
          <Button size="sm" className="h-10 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] uppercase tracking-widest flex-1 sm:flex-none px-4 shadow-lg shadow-emerald-600/20">
            PAY NOW
          </Button>
        </div>
      </CardFooter>
    </CardWrapper>
  )
}
