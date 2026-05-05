'use client'

import { Progress } from '@/components/ui/progress'
import { cn, formatRupiah } from '@/lib/utils'

interface CreditLimitBarProps {
  totalLimit?: number;
  usedAmount?: number;
}

export function CreditLimitBar({
  totalLimit = 5000000,
  usedAmount = 1200000,
}: CreditLimitBarProps) {
  const percentageUsed = (usedAmount / totalLimit) * 100
  const available = totalLimit - usedAmount

  return (
    <div className={cn(
      "rounded-2xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="space-y-8">
        {/* Top section with amounts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-12">
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Total Limit</p>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100 tabular-nums tracking-tight">{formatRupiah(totalLimit)}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Used Amount</p>
            <p className="text-2xl font-black text-red-500 tabular-nums tracking-tight">{formatRupiah(usedAmount)}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Available Credit</p>
            <p className="text-2xl font-black text-emerald-500 tabular-nums tracking-tight">{formatRupiah(available)}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Credit Utilization</span>
            <span className={cn(
              "text-sm font-black tabular-nums px-3 py-1 rounded-lg",
              percentageUsed > 80 ? 'bg-red-500/10 text-red-500' :
              percentageUsed > 50 ? 'bg-yellow-500/10 text-yellow-500' :
              'bg-emerald-500/10 text-emerald-500'
            )}>
              {percentageUsed.toFixed(1)}%
            </span>
          </div>
          <Progress
            value={percentageUsed}
            className={cn(
              "h-3 bg-slate-100 dark:bg-slate-800",
              percentageUsed > 80 ? "[&>div]:bg-red-500" :
              percentageUsed > 50 ? "[&>div]:bg-yellow-500" :
              "[&>div]:bg-emerald-500"
            )}
          />
        </div>

        {/* Info text */}
        <div className="flex items-center gap-3 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <div className={cn(
            "w-2 h-2 rounded-full animate-pulse",
            percentageUsed > 80 ? 'bg-red-500' :
            percentageUsed > 50 ? 'bg-yellow-500' :
            'bg-emerald-500'
          )} />
          <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
            {percentageUsed > 80
              ? 'High credit utilization. Consider paying down your balance soon.'
              : percentageUsed > 50
              ? 'Moderate credit usage. Keep an eye on your upcoming spending.'
              : 'Healthy credit usage. Your financial position is currently solid.'}
          </p>
        </div>
      </div>
    </div>
  )
}
