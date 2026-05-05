'use client'

import { Badge } from '@/components/ui/badge'
import { cn, formatRupiah, formatDate, getStatusColor } from '@/lib/utils'

interface BillDetailHeaderProps {
  period: string;
  status: 'BILLED' | 'OVERDUE' | 'PAID';
  totalAmount: number;
  dueDate: Date;
  createdAt?: Date;
}

export function BillDetailHeader({
  period,
  status,
  totalAmount,
  dueDate,
  createdAt,
}: BillDetailHeaderProps) {
  return (
    <div className={cn(
      'rounded-2xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300',
      'bg-white dark:bg-slate-900/40',
      'border-slate-200 dark:border-slate-700/50'
    )}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Bill Period</p>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">{period}</h1>
            <Badge className={cn(getStatusColor(status), "rounded-lg px-3 py-1 text-[10px] font-black uppercase tracking-widest")}>
              {status}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Total Amount</p>
          <p className="text-2xl md:text-3xl font-black text-slate-900 dark:text-slate-100 tabular-nums tracking-tight">
            {formatRupiah(totalAmount)}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Due Date</p>
          <p className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">{formatDate(dueDate)}</p>
        </div>

        <div className="hidden sm:block">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Created</p>
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">{createdAt ? formatDate(createdAt) : 'N/A'}</p>
        </div>

        <div className="flex items-end pt-2 sm:pt-0">
          <button className={cn(
            "w-full px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg",
            status === 'PAID'
              ? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
              : "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20 active:scale-[0.98]"
          )}>
            {status === 'PAID' ? 'Bill Paid' : 'Pay Statement'}
          </button>
        </div>
      </div>
    </div>
  )
}
