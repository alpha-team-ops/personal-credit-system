'use client'

import { Button } from '@/components/ui/button'
import { cn, formatRupiah, formatDate, daysBetween } from '@/lib/utils'
import { AlertTriangle, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { typography, iconSizes } from '@/lib/design-tokens'
import { CardWrapper, CardContent, CardFooter } from '@/components/ui/card-wrapper'
import { CardLabel, CardValue, CardBadge } from '@/components/cards/card-title'

interface CurrentBillCardProps {
  billId?: string;
  totalAmount?: number;
  principal?: number;
  interest?: number;
  penalty?: number;
  dueDate?: Date;
  paidAmount?: number;
}

export function CurrentBillCard({
  billId = 'bill-2026-03',
  totalAmount = 2500000,
  principal = 2200000,
  interest = 2000000,
  penalty = 100000,
  dueDate = new Date('2026-03-31'),
  paidAmount = 0,
}: CurrentBillCardProps) {
  const today = new Date()
  const daysUntilDue = daysBetween(today, dueDate)
  const isOverdue = daysUntilDue < 0
  const paymentProgress = (paidAmount / totalAmount) * 100

  return (
    <CardWrapper variant={isOverdue ? 'elevated' : 'default'} className={cn(
      "p-6 h-full flex flex-col relative overflow-hidden",
      isOverdue && "border-red-300/50 dark:border-red-500/30 bg-red-500/5 dark:bg-red-500/8"
    )}>
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <CardLabel>Current Bill</CardLabel>
          <CardValue size="xl" color={isOverdue ? 'error' : 'primary'}>
            {formatRupiah(totalAmount)}
          </CardValue>
        </div>
        {isOverdue && (
          <div className="p-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex-shrink-0">
            <AlertTriangle className={iconSizes.md} />
          </div>
        )}
      </div>

      <CardContent className="mb-6 space-y-3">
        <div className="flex justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-bold">Principal</span>
          <span className="font-black text-slate-900 dark:text-slate-100">{formatRupiah(principal)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-bold">Interest</span>
          <span className="font-black text-slate-900 dark:text-slate-100">{formatRupiah(interest)}</span>
        </div>
        {isOverdue && (
          <div className="flex justify-between text-xs pt-2 border-t border-red-200 dark:border-red-500/20">
            <span className="font-bold text-red-600 dark:text-red-400">Penalty</span>
            <span className="font-black text-red-600 dark:text-red-400">{formatRupiah(penalty)}</span>
          </div>
        )}
      </CardContent>

      <div className="mb-6 pt-4 border-t border-slate-100/50 dark:border-slate-700/30 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <CardLabel>Due Date</CardLabel>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {formatDate(dueDate)}
            </p>
          </div>
          <CardBadge 
            variant={isOverdue ? 'error' : 'success'}
            animated={isOverdue}
          >
            {isOverdue ? `${Math.abs(daysUntilDue)}D OVERDUE` : `${daysUntilDue}D LEFT`}
          </CardBadge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <CardLabel>Payment Progress</CardLabel>
            <span className="text-xs font-black text-slate-900 dark:text-slate-100">
              {paymentProgress.toFixed(0)}%
            </span>
          </div>
          <div className="relative h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-700/30">
            <div 
              className={cn(
                'h-full transition-all duration-1000 ease-out shadow-lg',
                isOverdue ? 'bg-red-600 shadow-red-500/20' : 'bg-emerald-600 shadow-emerald-500/20'
              )}
              style={{ width: `${paymentProgress}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {formatRupiah(paidAmount)} of {formatRupiah(totalAmount)}
          </p>
        </div>
      </div>

      <CardFooter border={false} className="mt-auto pt-6 border-t border-slate-100/50 dark:border-slate-700/30 flex-col gap-3">
        <Button
          className={cn(
            "w-full rounded-lg font-black uppercase tracking-widest text-xs py-5 transition-all",
            isOverdue 
              ? "bg-red-600 hover:bg-red-700 text-white" 
              : "bg-blue-600 hover:bg-blue-700 text-white"
          )}
        >
          Pay Now
        </Button>
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full rounded-lg border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-[10px] uppercase font-bold hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <Link href={`/bills/${billId}`} className="flex items-center justify-center gap-1">
            View Details <ChevronRight className={iconSizes.xs} />
          </Link>
        </Button>
      </CardFooter>
    </CardWrapper>
  )
}
