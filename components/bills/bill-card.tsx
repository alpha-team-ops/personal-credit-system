'use client'

import { cn, formatRupiah, formatDate, daysBetween, getStatusColor } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AlertTriangle, Eye } from 'lucide-react'
import Link from 'next/link'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses, getStatusBadgeClasses } from '@/lib/design-tokens'

interface BillCardProps {
  id: string;
  period: string;
  totalAmount: number;
  dueDate: Date;
  status: 'BILLED' | 'OVERDUE' | 'PAID';
  transactionCount?: number;
}

export function BillCard({
  id,
  period,
  totalAmount,
  dueDate,
  status,
  transactionCount = 0,
}: BillCardProps) {
  const today = new Date()
  const daysOverdue = daysBetween(dueDate, today)
  const isOverdue = status === 'OVERDUE'
  const statusBadge = getStatusBadgeClasses(status)

  return (
    <div
      className={cn(
        getCardClasses('light'),
        'p-6 backdrop-blur-md transition-all duration-300 relative overflow-hidden',
        'hover:shadow-lg hover:shadow-slate-900/20 group',
        isOverdue
          ? 'border-red-500/30 dark:border-red-500/40 bg-red-500/5 dark:bg-red-500/10'
          : status === 'PAID'
          ? 'border-emerald-500/30 dark:border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10'
          : 'border-yellow-500/30 dark:border-yellow-500/40 bg-yellow-500/5 dark:bg-yellow-500/10'
      )}
    >
      {/* Status Glow Aksen */}
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-20 transition-opacity group-hover:opacity-30",
        isOverdue ? "bg-red-500" : status === 'PAID' ? "bg-emerald-500" : "bg-yellow-500"
      )} />

      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex-1 min-w-0">
          <p className={TYPOGRAPHY.label}>Bill Period</p>
          <h3 className={`${TYPOGRAPHY.h4} truncate`}>{period}</h3>
        </div>
        <div className={cn(
          "p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110",
          isOverdue ? "bg-red-500/10 text-red-500" : status === 'PAID' ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
        )}>
          {isOverdue ? <AlertTriangle className={ICON_SIZES.md} /> : <Eye className={ICON_SIZES.md} />}
        </div>
      </div>

      <div className="space-y-4 mb-6 relative z-10">
        <div>
          <p className={TYPOGRAPHY.label}>Total Amount</p>
          <p className={cn(
            "text-2xl font-black tabular-nums tracking-tight",
            isOverdue ? "text-red-500" : status === 'PAID' ? "text-emerald-500" : "text-yellow-500"
          )}>
            {formatRupiah(totalAmount)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1">
            <p className={TYPOGRAPHY.label}>Due Date</p>
            <p className={COLORS.textSecondary}>{formatDate(dueDate)}</p>
          </div>
          <div className={cn(
            "inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border self-start sm:self-center",
            isOverdue 
              ? "bg-red-500/10 text-red-500 border-red-500/20" 
              : status === 'PAID'
              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
              : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
          )}>
            {status}
          </div>
        </div>

        {isOverdue && (
          <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-3 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <p className="text-[10px] text-red-500 font-black uppercase tracking-widest">
              {Math.abs(daysOverdue)} days overdue - Action required
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 relative z-10">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {transactionCount} transaction{transactionCount !== 1 ? 's' : ''}
        </span>
        <Button
          asChild
          size="sm"
          className={cn(
            "rounded-xl font-bold text-xs h-9 px-5 transition-all duration-300 shadow-lg",
            isOverdue 
              ? "bg-red-500 hover:bg-red-600 text-white shadow-red-500/20" 
              : status === 'PAID'
              ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20"
              : "bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-white shadow-slate-500/10"
          )}
        >
          <Link href={`/bills/${id}`} className="flex items-center gap-2">
            View Details
          </Link>
        </Button>
      </div>
    </div>
  )
}
