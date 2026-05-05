'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  ShoppingBag, 
  Target, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Store,
  MapPin,
  CalendarDays
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface InsightsGridProps {
  topMerchant: { name: string, count: number, total: number }
  projection: { month: string, estimatedAmount: number }
}

export function InsightsGrid({ topMerchant, projection }: InsightsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Top Merchant Insight */}
      <div className={cn(
        "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300 relative overflow-hidden group",
        "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800",
        "hover:border-blue-500/30"
      )}>
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
           <Store className="h-16 w-16" />
        </div>
        <div className="flex items-center gap-3 mb-6">
           <div className="h-8 w-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Store className="h-4 w-4" />
           </div>
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Favorite Merchant</span>
        </div>
        <div className="space-y-4">
           <h4 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">{topMerchant.name}</h4>
           <div className="flex items-center gap-6">
              <div>
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Visits</p>
                 <p className="text-lg font-black text-slate-900 dark:text-slate-100">{topMerchant.count}x</p>
              </div>
              <div>
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total Spent</p>
                 <p className="text-lg font-black text-blue-500">{formatRupiah(topMerchant.total)}</p>
              </div>
           </div>
        </div>
        <Button variant="ghost" className="w-full mt-6 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-[9px] font-black uppercase tracking-widest hover:text-blue-500">
           View Transactions <ArrowRight className="h-3 w-3 ml-2" />
        </Button>
      </div>

      {/* Monthly Projection */}
      <div className={cn(
        "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300 relative overflow-hidden group",
        "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white",
        "hover:border-emerald-500/30"
      )}>
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
           <Sparkles className="h-16 w-16 text-emerald-500" />
        </div>
        <div className="flex items-center gap-3 mb-6">
           <div className="h-8 w-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Target className="h-4 w-4" />
           </div>
           <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Spending Projection</span>
        </div>
        <div className="space-y-4">
           <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest leading-relaxed">
              Based on your pattern, your spending in <span className="text-slate-900 dark:text-white font-black">{projection.month}</span> is estimated at:
           </p>
           <h4 className="text-4xl font-black text-emerald-600 dark:text-emerald-500 tracking-tighter tabular-nums">
              {formatRupiah(projection.estimatedAmount)}
           </h4>
        </div>
        <div className="mt-8 p-3 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center gap-3">
           <CalendarDays className="h-4 w-4 text-slate-500 dark:text-slate-400" />
           <p className="text-[9px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-widest">Projection confidence: 88%</p>
        </div>
      </div>

      {/* Comparison Insight */}
      <div className={cn(
        "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300 relative overflow-hidden",
        "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800"
      )}>
        <div className="flex items-center gap-3 mb-6">
           <div className="h-8 w-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <TrendingUp className="h-4 w-4" />
           </div>
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency Insight</span>
        </div>
        <div className="space-y-6">
           <div className="space-y-2">
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">Food & Beverage is up 12%</p>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                 <div className="h-full w-[12%] bg-red-500" />
              </div>
           </div>
           <div className="space-y-2">
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">Shopping is down 8%</p>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                 <div className="h-full w-[8%] bg-emerald-500" />
              </div>
           </div>
           <p className="text-[10px] font-medium text-slate-500 leading-relaxed uppercase tracking-tight pt-4">
              You saved <span className="text-emerald-500 font-black">Rp 450.000</span> in Shopping this month. Great job!
           </p>
        </div>
      </div>
    </div>
  )
}
