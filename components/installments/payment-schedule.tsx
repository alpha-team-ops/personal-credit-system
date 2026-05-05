'use client'

import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { CheckCircle2, Clock, AlertCircle, Calendar, ArrowRight } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'

interface PaymentItem {
  month: number
  dueDate: Date
  amount: number
  status: 'PAID' | 'CURRENT' | 'UPCOMING'
}

interface PaymentScheduleProps {
  payments: PaymentItem[]
  title: string
}

export function PaymentSchedule({ payments, title }: PaymentScheduleProps) {
  const paidMonths = payments.filter(p => p.status === 'PAID').length
  const totalMonths = payments.length
  const totalPaid = payments.filter(p => p.status === 'PAID').reduce((sum, p) => sum + p.amount, 0)
  const remaining = payments.filter(p => p.status !== 'PAID').reduce((sum, p) => sum + p.amount, 0)
  const progress = (paidMonths / totalMonths) * 100

  return (
    <div className={cn(
      "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300 flex flex-col h-full",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      {/* Header Summary */}
      <div className="space-y-6 mb-8 pb-8 border-b border-slate-100 dark:border-slate-800/50">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Payment Schedule</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest truncate max-w-[200px]">{title}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Total Paid</p>
            <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(totalPaid)}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Remaining</p>
            <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(remaining)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-slate-500">
            <span>{paidMonths} / {totalMonths} Months</span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <Progress value={progress} className="h-1.5 bg-slate-100 dark:bg-slate-800" />
        </div>
      </div>

      {/* Timeline Section */}
      <div className="flex-1 overflow-y-auto pr-2 -mr-2 custom-scrollbar max-h-[400px]">
        <div className="relative space-y-6">
          {/* Connection Line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-800 z-0" />

          {payments.map((item, idx) => {
            const isPaid = item.status === 'PAID'
            const isCurrent = item.status === 'CURRENT'
            const isUpcoming = item.status === 'UPCOMING'
            
            return (
              <div key={idx} className={cn(
                "relative z-10 flex items-start gap-4 transition-all duration-500",
                isUpcoming && "opacity-50"
              )}>
                {/* Dot */}
                <div className={cn(
                  "h-6 w-6 rounded-full flex items-center justify-center border-2 z-20 flex-shrink-0 mt-2 transition-all duration-500",
                  isPaid ? "bg-emerald-500 border-emerald-400 text-white" : 
                  isCurrent ? "bg-blue-500 border-blue-400 text-white ring-4 ring-blue-500/20 animate-pulse" :
                  "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                )}>
                  {isPaid && <CheckCircle2 className="h-3 w-3" />}
                </div>

                {/* Card */}
                <div className={cn(
                  "flex-1 p-4 rounded-2xl border transition-all duration-300",
                  isPaid ? "bg-emerald-500/5 border-emerald-500/10" : 
                  isCurrent ? "bg-blue-500/10 border-blue-500/30 ring-1 ring-blue-500/20 shadow-lg shadow-blue-500/5" :
                  "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700/50"
                )}>
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Month {item.month}</p>
                    {isCurrent && <span className="text-[8px] font-black bg-blue-500 text-white px-1.5 py-0.5 rounded uppercase tracking-widest">CURRENT</span>}
                    {isPaid && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                  </div>
                  
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{formatDate(item.dueDate)}</p>
                    <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(item.amount)}</p>
                  </div>

                  {isCurrent && (
                    <Button size="sm" className="w-full mt-3 h-8 bg-blue-500 hover:bg-blue-600 text-white font-black text-[9px] uppercase tracking-widest rounded-xl">
                      PAY NOW <ArrowRight className="h-3 w-3 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
