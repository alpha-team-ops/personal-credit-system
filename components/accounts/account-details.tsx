'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah } from '@/lib/utils'
import { RefreshCw, Trash2, CheckCircle, Info, Banknote } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { useToast } from '@/lib/toast-context'

interface AccountDetailsProps {
  accountId?: string;
  accountName?: string;
  accountType?: string;
  type?: 'bank' | 'ewallet' | 'cash' | 'virtual';
  balance?: number;
  chartData?: Array<{ date: string; balance: number }>;
  onSync?: () => void;
  onDelete?: (id: string) => void;
}

export function AccountDetails({
  accountId = 'acc-1',
  accountName = 'BCA Checking',
  accountType = 'Bank Account',
  type = 'bank',
  balance = 2500000,
  chartData = [
    { date: 'Mon', balance: 2100000 },
    { date: 'Tue', balance: 2250000 },
    { date: 'Wed', balance: 2150000 },
    { date: 'Thu', balance: 2400000 },
    { date: 'Fri', balance: 2500000 },
    { date: 'Sat', balance: 2480000 },
    { date: 'Sun', balance: 2500000 },
  ],
  onSync,
  onDelete,
}: AccountDetailsProps) {
  const { addToast } = useToast()
  const [newBalance, setNewBalance] = useState('')

  const handleUpdateBalance = () => {
    if (!newBalance) return
    addToast({
      type: 'success',
      title: 'Cash balance updated',
      description: `Balance updated to ${formatRupiah(Number(newBalance))}`,
      duration: 3000,
    })
    setNewBalance('')
  }

  return (
    <div className={cn(
      "rounded-2xl p-6 md:p-8 border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-blue-500 dark:text-slate-400">
            <Banknote className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none">{accountName}</h3>
              <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 uppercase tracking-widest border border-slate-200 dark:border-slate-700">
                {accountType}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Added Jan 2026</span>
              <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700" />
              <div className="flex items-center gap-1 text-emerald-500">
                <CheckCircle className="h-3 w-3" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Last synced 2m ago</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 sm:flex-none h-10 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-red-500/10 hover:text-red-500 text-slate-400 transition-all active:scale-[0.98]"
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete ${accountName}?`)) {
                onDelete?.(accountId)
              }
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 sm:flex-none h-10 px-6 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 font-black text-[10px] uppercase tracking-widest transition-all active:scale-[0.98]"
            onClick={onSync}
          >
            <RefreshCw className="h-3 w-3 mr-2" />
            Sync Now
          </Button>
        </div>
      </div>

      {/* Cash Specific Section */}
      {type === 'cash' && (
        <div className="mb-8 p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-500/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
              <Info className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-tight">Manual Account Update Required</p>
              <p className="text-[10px] font-medium text-amber-600 dark:text-amber-500/70 mt-0.5">Physical cash balances must be updated manually after spending.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Input 
              type="number" 
              placeholder="Enter new balance" 
              className="h-9 w-32 md:w-40 rounded-lg text-xs"
              value={newBalance}
              onChange={(e) => setNewBalance(e.target.value)}
            />
            <Button size="sm" className="h-9 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] uppercase tracking-widest" onClick={handleUpdateBalance}>
              Update
            </Button>
          </div>
        </div>
      )}

      <div className="mb-10 pb-10 border-b border-slate-100 dark:border-slate-800">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Current Balance</p>
        <p className="text-4xl md:text-5xl font-black text-emerald-500 tabular-nums tracking-tighter leading-none">{formatRupiah(balance)}</p>
      </div>

      {/* 7-Day Balance Chart */}
      <div className="mt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">7-Day Balance History</h4>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Balance Trend</span>
            </div>
          </div>
        </div>
        <div className="h-[250px] w-full -ml-4 md:-ml-8">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-800" vertical={false} opacity={0.5} />
              <XAxis
                dataKey="date"
                stroke="currentColor"
                className="text-slate-400"
                fontSize={10}
                fontWeight={900}
                tickLine={false}
                axisLine={false}
                dy={15}
              />
              <YAxis
                stroke="currentColor"
                className="text-slate-400"
                fontSize={10}
                fontWeight={900}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => value >= 1000000 ? `${(value / 1000000).toFixed(1)}M` : `${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: '1px solid rgba(0, 0, 0, 0.05)',
                  borderRadius: '16px',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
                itemStyle={{ color: '#10b981' }}
                labelStyle={{ color: '#64748b', marginBottom: '4px' }}
                formatter={(value) => [formatRupiah(value as number), 'Balance']}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#10b981"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorBalance)"
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4, stroke: 'white' }}
                activeDot={{ r: 7, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
