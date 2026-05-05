'use client'

import { Button } from '@/components/ui/button'
import { cn, formatRupiah, formatDate, daysBetween } from '@/lib/utils'
import { AlertTriangle, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Progress } from '@/components/ui/progress'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'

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
    <div className={cn(
      getCardClasses('dark'),
      "p-6 h-full flex flex-col relative overflow-hidden transition-all duration-300",
      isOverdue 
        ? "border-red-500/50 dark:border-red-500 bg-red-500/5 dark:bg-red-500/10 animate-pulse-subtle" 
        : "border-slate-200 dark:border-slate-700"
    )}>
      <style jsx global>{`
        @keyframes pulse-subtle {
          0%, 100% { border-color: rgba(239, 68, 68, 1); }
          50% { border-color: rgba(239, 68, 68, 0.4); }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>

      <div className="flex items-start justify-between mb-4">
        <div>
          <p className={TYPOGRAPHY.label}>
            Current Bill
          </p>
          <h3 className={cn(TYPOGRAPHY.h3, "tabular-nums tracking-tight")}>
            {formatRupiah(totalAmount)}
          </h3>
        </div>
        {isOverdue && (
          <AlertTriangle className={`${ICON_SIZES.md} text-red-500`} />
        )}
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wide">
          <span className={COLORS.textTertiary}>Principal</span>
          <span className={`${COLORS.textPrimary} font-black`}>{formatRupiah(principal)}</span>
        </div>
        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wide">
          <span className={COLORS.textTertiary}>Interest</span>
          <span className={`${COLORS.textPrimary} font-black`}>{formatRupiah(interest)}</span>
        </div>
        {isOverdue && (
          <div className="flex justify-between text-[11px] font-bold text-red-500 uppercase">
            <span>Penalty</span>
            <span className="font-black">{formatRupiah(penalty)}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 mb-6 mt-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Due Date</span>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{formatDate(dueDate)}</span>
          </div>
          <span className={cn(
            "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
            isOverdue ? "bg-red-500 text-white animate-pulse" : "bg-emerald-500/10 text-emerald-500"
          )}>
            {isOverdue ? `${Math.abs(daysUntilDue)} DAYS OVERDUE` : `${daysUntilDue} DAYS REMAINING`}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] font-bold">
            <span className={COLORS.textTertiary}>PAYMENT PROGRESS</span>
            <span className={COLORS.textSecondary}>
              {formatRupiah(paidAmount)} / {formatRupiah(totalAmount)} ({paymentProgress.toFixed(0)}%)
            </span>
          </div>
          <Progress value={paymentProgress} className="h-1.5 bg-slate-100 dark:bg-slate-800" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Button
          className={cn(
            "w-full rounded-xl font-black uppercase tracking-widest text-xs py-5",
            isOverdue ? "bg-red-500 hover:bg-red-600 text-white" : "bg-amber-500 hover:bg-amber-600 text-white"
          )}
        >
          Pay Now
        </Button>
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] uppercase font-bold"
        >
          <Link href={`/bills/${billId}`} className="flex items-center justify-center gap-1">
            View Details <ChevronRight className={ICON_SIZES.xs} />
          </Link>
        </Button>
      </div>
    </div>
  )
}
