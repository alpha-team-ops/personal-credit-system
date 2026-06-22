'use client'

import { cn, formatRupiah, formatDate, daysBetween } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { AlertTriangle, Eye } from 'lucide-react'
import Link from 'next/link'
import { typography, iconSizes, getStatusBadgeClasses } from '@/lib/design-tokens'
import { CardWrapper, CardHeader, CardContent, CardFooter } from '@/components/ui/card-wrapper'
import { CardTitle, CardValue, CardLabel, CardBadge } from '@/components/cards/card-title'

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
  const isPaid = status === 'PAID'
  const isBilled = status === 'BILLED'

  const getStatusVariant = () => {
    if (isOverdue) return 'error'
    if (isPaid) return 'success'
    return 'warning'
  }

  const getStatusColor = () => {
    if (isOverdue) return 'text-red-600 dark:text-red-400'
    if (isPaid) return 'text-emerald-600 dark:text-emerald-400'
    return 'text-amber-600 dark:text-amber-400'
  }

  const getIconBg = () => {
    if (isOverdue) return 'bg-red-500/10 text-red-600 dark:text-red-400'
    if (isPaid) return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
    return 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
  }

  return (
    <CardWrapper interactive variant="elevated" className="p-6 relative overflow-hidden group">
      <CardHeader border className="mb-6">
        <CardTitle icon={
          <div className={cn(getIconBg(), 'p-2.5 rounded-xl group-hover:scale-110 transition-transform')}>
            {isOverdue ? <AlertTriangle className={iconSizes.md} /> : <Eye className={iconSizes.md} />}
          </div>
        }>
          {period}
          <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
            Bill Period
          </span>
        </CardTitle>
        <CardBadge variant={getStatusVariant()}>{status}</CardBadge>
      </CardHeader>

      <CardContent className="mb-6">
        <div>
          <CardLabel>Total Amount</CardLabel>
          <CardValue size="lg" color={isOverdue ? 'error' : isPaid ? 'success' : 'warning'}>
            {formatRupiah(totalAmount)}
          </CardValue>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100/50 dark:border-slate-700/30">
          <div>
            <CardLabel>Due Date</CardLabel>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {formatDate(dueDate)}
            </p>
          </div>
          <div>
            <CardLabel>Days Remaining</CardLabel>
            <p className={cn('text-sm font-bold', getStatusColor())}>
              {isOverdue ? `${Math.abs(daysOverdue)} overdue` : `${daysOverdue} left`}
            </p>
          </div>
        </div>

        {isOverdue && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-300/30 dark:border-red-500/30 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-600 dark:bg-red-400 animate-pulse flex-shrink-0" />
            <p className="text-[11px] font-black text-red-600 dark:text-red-400 uppercase tracking-wider">
              Action required - {Math.abs(daysOverdue)} days overdue
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter border={false} className="pt-4 border-t border-slate-100/50 dark:border-slate-700/30 justify-between items-center">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {transactionCount} transaction{transactionCount !== 1 ? 's' : ''}
        </span>
        <Button
          asChild
          size="sm"
          className={cn(
            'rounded-xl font-bold text-xs h-9 px-4 transition-all',
            isOverdue 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : isPaid
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          )}
        >
          <Link href={`/bills/${id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </CardWrapper>
  )
}
