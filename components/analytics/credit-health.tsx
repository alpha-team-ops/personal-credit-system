'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  ReferenceLine
} from 'recharts'
import { Activity, Zap, Info, Clock, Calendar } from 'lucide-react'

interface CreditHealthProps {
  incomeVsExpenseData: { date: string, income: number, expense: number }[]
  utilizationData: { month: string, value: number }[]
}

export function CreditHealth({ incomeVsExpenseData, utilizationData }: CreditHealthProps) {
  // Peak usage hours mock (0-23)
  const peakUsage = [
    { hour: '00', val: 5 }, { hour: '04', val: 2 }, { hour: '08', val: 15 },
    { hour: '12', val: 45 }, { hour: '16', val: 30 }, { hour: '20', val: 65 },
    { hour: '23', val: 20 }
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Income vs Expense Line Chart */}
      <div className={cn(
        "lg:col-span-2 rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
        "bg-white dark:bg-slate-900/40",
        "border-slate-200 dark:border-slate-700/50"
      )}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Income vs Expenses</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Financial Cashflow Trend</p>
            </div>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Income</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Expenses</span>
             </div>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={incomeVsExpenseData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 9, fontWeight: 900, fill: '#64748b' }} 
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any) => formatRupiah(value)}
              />
              <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
              <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Credit Utilization & Peak Usage */}
      <div className="space-y-8">
        <div className={cn(
          "rounded-[2.5rem] p-6 backdrop-blur-md border transition-all duration-300",
          "bg-white dark:bg-slate-900/40",
          "border-slate-200 dark:border-slate-700/50"
        )}>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Credit Utilization Trend</p>
          <div className="h-[120px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={utilizationData}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '10px', border: 'none', fontSize: '10px' }}
                  formatter={(value: any) => [`${value}%`, 'Utilization']}
                />
                <ReferenceLine y={30} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'right', value: '30%', fill: '#ef4444', fontSize: 8, fontWeight: 900 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-between">
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Avg: 42%</span>
             <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Limit Alert</span>
          </div>
        </div>

        <div className={cn(
          "rounded-[2.5rem] p-6 backdrop-blur-md border transition-all duration-300",
          "bg-white dark:bg-slate-900/40",
          "border-slate-200 dark:border-slate-700/50"
        )}>
           <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Peak Spending Hours</p>
              <Clock className="h-3 w-3 text-slate-400" />
           </div>
           <div className="flex items-end justify-between h-[80px] gap-1">
              {peakUsage.map((p, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                   <div 
                    className="w-full bg-blue-500/20 rounded-t-sm group relative"
                    style={{ height: `${p.val}%` }}
                   >
                      <div className={cn(
                        "absolute inset-0 bg-blue-500 transition-opacity opacity-0 group-hover:opacity-100",
                        p.val > 50 && "opacity-60"
                      )} />
                   </div>
                   <span className="text-[8px] font-black text-slate-500">{p.hour}</span>
                </div>
              ))}
           </div>
           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-4 text-center">
              Peak traffic: <span className="text-slate-900 dark:text-slate-100 font-black">20:00 - 22:00</span>
           </p>
        </div>
      </div>
    </div>
  )
}
