'use client'

import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { 
  ShoppingBag, 
  CreditCard, 
  PieChart as PieChartIcon, 
  ChevronRight,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from 'recharts'

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

interface BillBreakdownProps {
  period: string
  transactions: any[]
  installments: any[]
}

export function BillBreakdown({ period, transactions, installments }: BillBreakdownProps) {
  const categoryData = [
    { name: 'Shopping', value: 4500000 },
    { name: 'Food', value: 1200000 },
    { name: 'Services', value: 800000 },
    { name: 'Others', value: 500000 },
  ]

  return (
    <div className="space-y-8">
      {/* Analytics & Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={cn(
          "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
          "bg-white dark:bg-slate-900/40",
          "border-slate-200 dark:border-slate-700/50"
        )}>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <PieChartIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Spending Breakdown</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{period}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="h-[200px] w-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              {categoryData.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{cat.name}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900 dark:text-slate-100">{formatRupiah(cat.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Installments Due in this period */}
        <div className={cn(
          "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
          "bg-white dark:bg-slate-900/40",
          "border-slate-200 dark:border-slate-700/50"
        )}>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Period Installments</h3>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Due in {period}</p>
            </div>
          </div>

          <div className="space-y-4">
            {installments.map((inst, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 transition-all hover:border-amber-500/30">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">{inst.name}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Month {inst.month} of {inst.totalMonths}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900 dark:text-slate-100">{formatRupiah(inst.amount)}</p>
                  <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">Upcoming</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className={cn(
        "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
        "bg-white dark:bg-slate-900/40",
        "border-slate-200 dark:border-slate-700/50"
      )}>
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8">Transactions Included</h3>
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/50 hover:bg-transparent">
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Date</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Description</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Category</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10 text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx, idx) => (
              <TableRow key={idx} className="border-slate-700/30 hover:bg-slate-800/20">
                <TableCell className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">{formatDate(tx.date)}</TableCell>
                <TableCell className="text-xs font-black text-slate-900 dark:text-slate-100">{tx.description}</TableCell>
                <TableCell>
                   <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 uppercase tracking-widest">
                      {tx.category}
                   </span>
                </TableCell>
                <TableCell className="text-right font-black text-slate-900 dark:text-slate-100 text-sm">{formatRupiah(tx.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
