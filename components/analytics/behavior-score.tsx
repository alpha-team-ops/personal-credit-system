'use client'

import { cn } from '@/lib/utils'
import { 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Zap,
  Star
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts'

interface BehaviorScoreProps {
  score: number
  factors: {
    label: string
    value: string
    status: 'OPTIMAL' | 'GOOD' | 'WARNING'
    icon: any
  }[]
}

export function BehaviorScore({ score, factors }: BehaviorScoreProps) {
  const getBadge = (s: number) => {
    if (s >= 90) return { label: 'EXCELLENT', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' }
    if (s >= 70) return { label: 'GOOD', color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' }
    return { label: 'NEEDS IMPROVEMENT', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' }
  }

  const badge = getBadge(score)

  // Data for the semi-circle gauge
  const data = [
    { value: score },
    { value: 100 - score }
  ]

  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300 h-full",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Behavior Score</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Financial Discipline Index</p>
          </div>
        </div>
        <span className={cn(
          "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
          badge.color
        )}>
          {badge.label}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Gauge Section */}
        <div className="relative h-[200px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="80%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
              >
                <Cell fill={score >= 70 ? "#10b981" : score >= 40 ? "#f59e0b" : "#ef4444"} />
                <Cell fill="#1e293b" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-center">
            <p className="text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tighter">{score}</p>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Points</p>
          </div>
        </div>

        {/* Factors Section */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Core Factors</h4>
          {factors.map((factor, idx) => {
            const Icon = factor.icon
            return (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center",
                    factor.status === 'OPTIMAL' ? "bg-emerald-500/10 text-emerald-500" :
                    factor.status === 'GOOD' ? "bg-blue-500/10 text-blue-500" :
                    "bg-amber-500/10 text-amber-500"
                  )}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{factor.label}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-slate-900 dark:text-slate-100">{factor.value}</p>
                  <p className={cn(
                    "text-[8px] font-bold uppercase",
                    factor.status === 'OPTIMAL' ? "text-emerald-500" :
                    factor.status === 'GOOD' ? "text-blue-500" :
                    "text-amber-500"
                  )}>{factor.status}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Insight Footer */}
      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center flex-shrink-0">
          <Zap className="h-4 w-4 text-emerald-500" />
        </div>
        <div>
           <p className="text-[10px] font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight mb-1">Coach Tip</p>
           <p className="text-[10px] font-medium text-slate-500 leading-relaxed uppercase tracking-tight">
              Your utilization is slightly high (68%). Keep it below 30% for 3 consecutive months to reach "EXCELLENT" status.
           </p>
        </div>
      </div>
    </div>
  )
}
