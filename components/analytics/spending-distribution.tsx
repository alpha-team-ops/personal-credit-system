'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { PieChart as PieChartIcon, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react'

const PIE_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#6366f1']

interface SpendingDistributionProps {
  categoryData: { name: string, value: number }[]
  monthlyData: { month: string, amount: number }[]
  comparison: {
    percentage: number
    isUp: boolean
    period: string
  }
}

export function SpendingDistribution({ categoryData, monthlyData, comparison }: SpendingDistributionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Category Pie Chart */}
      <div className={cn(
        "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
        "bg-white dark:bg-slate-900/40",
        "border-slate-200 dark:border-slate-700/50"
      )}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <PieChartIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">By Category</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Spending Distribution</p>
            </div>
          </div>
          <div className="text-right">
             <div className={cn(
               "flex items-center gap-1 text-[10px] font-black uppercase tracking-widest",
               comparison.isUp ? "text-red-500" : "text-emerald-500"
             )}>
                {comparison.isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {comparison.percentage}% {comparison.isUp ? 'Increase' : 'Decrease'}
             </div>
             <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">vs {comparison.period}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="h-[250px] w-full md:w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => formatRupiah(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full md:w-1/2 space-y-3">
            {categoryData.slice(0, 5).map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{cat.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900 dark:text-slate-100">{formatRupiah(cat.value)}</span>
              </div>
            ))}
            <button className="w-full mt-2 text-[8px] font-black text-blue-500 uppercase tracking-[0.2em] hover:underline">
              View All Categories
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Bar Chart */}
      <div className={cn(
        "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
        "bg-white dark:bg-slate-900/40",
        "border-slate-200 dark:border-slate-700/50"
      )}>
        <div className="flex items-center gap-4 mb-8">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <ArrowUpRight className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Monthly Trend</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Last 6 Months Spending</p>
          </div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 9, fontWeight: 900, fill: '#64748b' }} 
                dy={10}
              />
              <YAxis 
                hide 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any) => formatRupiah(value)}
              />
              <Bar 
                dataKey="amount" 
                fill="url(#barGradient)" 
                radius={[6, 6, 0, 0]}
                barSize={30}
              />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
