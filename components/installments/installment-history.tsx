'use client'

import { Badge } from '@/components/ui/badge'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { CheckCircle, History, ExternalLink, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CompletedInstallment {
  id: string
  name: string
  totalMonths: number
  totalAmount: number
  completedDate: Date
  type: 'COMPLETED' | 'EARLY_REPAYMENT'
}

interface InstallmentHistoryProps {
  history: CompletedInstallment[]
}

export function InstallmentHistory({ history }: InstallmentHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-slate-50 dark:bg-slate-900/20 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800">
        <History className="h-12 w-12 mb-4 opacity-20" />
        <p className="text-sm font-bold uppercase tracking-widest">No completed installments yet</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {history.map((item) => (
        <div 
          key={item.id}
          className={cn(
            "p-5 rounded-3xl border transition-all duration-300 group",
            "bg-slate-50/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800/50",
            "hover:border-slate-200 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800/50"
          )}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 transition-colors">
              <CheckCircle className="h-5 w-5" />
            </div>
            <Badge className={cn(
              "rounded font-black text-[8px] uppercase tracking-widest h-5 px-2",
              item.type === 'EARLY_REPAYMENT' ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"
            )}>
              {item.type.replace('_', ' ')}
            </Badge>
          </div>
          
          <div className="space-y-1 mb-4">
            <h4 className="text-sm font-black text-slate-700 dark:text-slate-300 truncate">{item.name}</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {item.totalMonths} Months • Completed {formatDate(item.completedDate)}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/50">
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Total Paid</p>
              <p className="text-xs font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(item.totalAmount)}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-emerald-500">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
