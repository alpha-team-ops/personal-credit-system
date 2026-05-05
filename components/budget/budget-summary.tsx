'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { Wallet, TrendingDown, Clock, ArrowUpRight, Zap } from 'lucide-react'

interface BudgetSummaryProps {
  totalBudget: number
  totalSpent: number
  daysRemaining: number
}

export function BudgetSummary({ totalBudget, totalSpent, daysRemaining }: BudgetSummaryProps) {
  const progress = (totalSpent / totalBudget) * 100
  const remaining = totalBudget - totalSpent
  const dailySafeSpend = remaining / daysRemaining

  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 md:p-10 backdrop-blur-md border transition-all duration-300 relative overflow-hidden group",
      "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg dark:shadow-slate-900/20"
    )}>
      {/* Background Decor */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] group-hover:bg-blue-500/20 transition-colors" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        <div className="space-y-8">
           <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                 <Wallet className="h-6 w-6" />
              </div>
              <div>
                 <h3 className="text-xl font-black tracking-tight uppercase">Monthly Budget</h3>
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Spending Status Overview</p>
              </div>
           </div>

           <div className="space-y-4">
              <div className="flex items-end justify-between">
                 <p className="text-5xl font-black tracking-tighter tabular-nums">
                    {formatRupiah(totalSpent)}
                    <span className="text-xl text-slate-500 ml-2">/ {formatRupiah(totalBudget)}</span>
                 </p>
                 <span className={cn(
                    "text-lg font-black tabular-nums",
                    progress > 90 ? "text-red-500" : progress > 70 ? "text-amber-500" : "text-emerald-500"
                 )}>
                    {progress.toFixed(0)}%
                 </span>
              </div>
              <div className="relative h-4 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                 <div 
                  className={cn(
                    "h-full transition-all duration-1000 ease-out shadow-lg",
                    progress > 90 ? "bg-red-500 shadow-red-500/20" : progress > 70 ? "bg-amber-500 shadow-amber-500/20" : "bg-emerald-500 shadow-emerald-500/20"
                  )}
                  style={{ width: `${progress}%` }}
                 />
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Remaining Balance</p>
              <p className="text-2xl font-black tracking-tight tabular-nums text-emerald-500">{formatRupiah(remaining)}</p>
              <div className="flex items-center gap-2 mt-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                 <Clock className="h-3 w-3" />
                 {daysRemaining} Days Left in Period
              </div>
           </div>

           <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Safe Daily Spending</p>
              <p className="text-2xl font-black tracking-tight tabular-nums text-blue-400">{formatRupiah(dailySafeSpend)}</p>
              <div className="flex items-center gap-2 mt-4 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                 <TrendingDown className="h-3 w-3" />
                 Optimized for Budget
              </div>
           </div>

           <div className="md:col-span-2 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-4 group/tip">
              <Zap className="h-5 w-5 text-blue-400 group-hover/tip:animate-pulse" />
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
                 At your current rate, you will exceed your budget by <span className="text-red-600 dark:text-red-400 font-black">Rp 1.2M</span>. Consider reducing entertainment expenses for the next 5 days.
              </p>
           </div>
        </div>
      </div>
    </div>
  )
}
