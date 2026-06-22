'use client'

import { TrendingUp, TrendingDown, ArrowUp, ArrowDown } from 'lucide-react'
import { cn, formatRupiah } from '@/lib/utils'
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'
import { typography, colors, iconSizes, getCardClasses } from '@/lib/design-tokens'

interface NetWorthCardProps {
  totalAssets: number
  totalDebt: number
  data?: { value: number }[]
}

const mockData = [
  { value: 30000000 },
  { value: 31000000 },
  { value: 30500000 },
  { value: 32000000 },
  { value: 33500000 },
  { value: 34000000 },
  { value: 35000000 },
]

export function NetWorthCard({ totalAssets, totalDebt, data = mockData }: NetWorthCardProps) {
  const netWorth = totalAssets - totalDebt
  const trend = netWorth >= 0 ? 'positive' : 'negative'

  return (
    <div
      className={cn(
        getCardClasses('dark'),
        'p-5 sm:p-6 transition-all duration-500 overflow-hidden relative flex flex-col h-full group',
        trend === 'positive' ? 'glow-emerald-hover' : 'glow-red-hover'
      )}
    >
      <div className="flex flex-col gap-1 mb-4">
        <p className={typography.label}>
          Net Worth
        </p>
        <h3 className={cn(
          typography.h3,
          'tabular-nums tracking-tight leading-none transition-colors duration-300',
          trend === 'positive' ? 'text-emerald-500' : 'text-red-500'
        )}>
          {formatRupiah(netWorth)}
        </h3>
      </div>

      <div className="absolute top-6 right-6">
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold">
          <TrendingUp className={`${iconSizes.xs}`} />
          <span className="whitespace-nowrap">+Rp 2.5M</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-emerald-500">
            <ArrowUp className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className={typography.labelSmall}>Assets</span>
          </div>
          <p className="text-xs sm:text-sm font-black truncate text-emerald-500">
            {formatRupiah(totalAssets)}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-red-500">
            <ArrowDown className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span className={typography.labelSmall}>Debt</span>
          </div>
          <p className="text-xs sm:text-sm font-black truncate text-red-500">
            {formatRupiah(totalDebt)}
          </p>
        </div>
      </div>

      <div className="mt-auto h-16 w-full -mx-6 -mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={trend === 'positive' ? '#10b981' : '#ef4444'} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={trend === 'positive' ? '#10b981' : '#ef4444'} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <YAxis hide domain={['dataMin - 1000000', 'dataMax + 1000000']} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={trend === 'positive' ? '#10b981' : '#ef4444'}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className={cn(
        "absolute bottom-2 right-4 text-[8px] sm:text-[9px] font-medium",
        colors.textMuted
      )}>
        from last month
      </p>
    </div>
  )
}
