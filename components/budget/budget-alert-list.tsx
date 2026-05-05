'use client'

import { cn } from '@/lib/utils'
import { 
  AlertTriangle, 
  Info, 
  TrendingUp, 
  Clock, 
  Bot, 
  ChevronRight,
  Zap,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BudgetAlert {
  id: string
  type: 'WARNING' | 'INFO' | 'SUCCESS' | 'CRITICAL'
  title: string
  description: string
  category?: string
}

interface BudgetAlertListProps {
  alerts: BudgetAlert[]
}

export function BudgetAlertList({ alerts }: BudgetAlertListProps) {
  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900",
      "border-slate-200 dark:border-slate-800"
    )}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Smart Budget Alerts</h3>
            <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">AI Insights & Reminders</p>
          </div>
        </div>
        <Button variant="ghost" className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Mark All as Read</Button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div 
            key={alert.id}
            className={cn(
              "p-5 rounded-3xl border transition-all duration-300 group cursor-pointer",
              alert.type === 'CRITICAL' ? "bg-red-500/5 border-red-500/20 hover:border-red-500/40" :
              alert.type === 'WARNING' ? "bg-amber-500/5 border-amber-500/20 hover:border-amber-500/40" :
              "bg-white/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110",
                alert.type === 'CRITICAL' ? "bg-red-500/10 text-red-500" :
                alert.type === 'WARNING' ? "bg-amber-500/10 text-amber-500" :
                "bg-blue-500/10 text-blue-500"
              )}>
                {alert.type === 'CRITICAL' || alert.type === 'WARNING' ? <AlertTriangle className="h-5 w-5" /> : <Info className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className={cn(
                    "text-sm font-black tracking-tight",
                    alert.type === 'CRITICAL' ? "text-red-500" : "text-slate-900 dark:text-slate-100"
                  )}>{alert.title}</h4>
                  {alert.category && (
                    <span className="text-[8px] font-black px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase tracking-widest border border-slate-200 dark:border-slate-700">
                      {alert.category}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-medium text-slate-500 leading-relaxed uppercase tracking-tight">
                  {alert.description}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400 mt-2" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
         <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <div key={i} className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-br from-blue-500 to-emerald-500 opacity-20" />
                 </div>
               ))}
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Bot Collector is monitoring {alerts.length} alerts</p>
         </div>
         <Button className="h-12 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-slate-900 dark:hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20 dark:shadow-slate-900/20 group">
            Open Bot Chat <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
         </Button>
      </div>
    </div>
  )
}
