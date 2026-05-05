'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { Receipt, CheckCircle2, Info, TrendingDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TaxCategory {
  name: string
  amount: number
  claimable: boolean
  claimNote?: string
}

interface TaxSummaryProps {
  year: number
  totalAnnualSpend: number
  categories: TaxCategory[]
}

export function TaxSummary({ year, totalAnnualSpend, categories }: TaxSummaryProps) {
  const totalClaimable = categories
    .filter(c => c.claimable)
    .reduce((sum, c) => sum + c.amount, 0)

  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800"
    )}>
      <div className="flex items-center gap-4 mb-10">
        <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
          <Receipt className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Tax Summary {year}</h3>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Annual spending breakdown for tax reporting</p>
        </div>
      </div>

      {/* Top-level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Total Annual Spend</p>
          <p className="text-2xl font-black text-slate-900 dark:text-slate-100 tabular-nums tracking-tight">{formatRupiah(totalAnnualSpend)}</p>
        </div>
        <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/15">
          <p className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-2">Total Claimable</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tight">{formatRupiah(totalClaimable)}</p>
        </div>
        <div className="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/15">
          <p className="text-[9px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-2">Non-Deductible</p>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400 tabular-nums tracking-tight">{formatRupiah(totalAnnualSpend - totalClaimable)}</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Category Breakdown</p>
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className={cn(
              "flex items-center gap-4 p-5 rounded-3xl border transition-all group",
              cat.claimable
                ? "bg-emerald-500/[0.03] border-emerald-500/15 hover:border-emerald-500/30"
                : "bg-slate-50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
            )}
          >
            <div className={cn(
              "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
              cat.claimable
                ? "bg-emerald-500/10 text-emerald-500"
                : "bg-slate-100 dark:bg-slate-800 text-slate-400"
            )}>
              {cat.claimable ? <CheckCircle2 className="h-5 w-5" /> : <Info className="h-5 w-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">{cat.name}</p>
              {cat.claimNote && (
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{cat.claimNote}</p>
              )}
            </div>

            <div className="text-right">
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(cat.amount)}</p>
              {cat.claimable ? (
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Claimable</span>
              ) : (
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Non-Deductible</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <TrendingDown className="h-5 w-5 text-emerald-500" />
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
            You may save up to <span className="font-black text-emerald-500">{formatRupiah(totalClaimable * 0.15)}</span> in tax deductions
          </p>
        </div>
        <Button className="h-12 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-amber-500/20 group whitespace-nowrap">
          Export Tax Report <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  )
}
