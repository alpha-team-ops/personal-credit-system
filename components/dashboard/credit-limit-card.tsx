'use client'

import { Progress } from '@/components/ui/progress'
import { cn, formatRupiah } from '@/lib/utils'
import { CreditCard } from 'lucide-react'
import { typography, colors, iconSizes, getCardClasses } from '@/lib/design-tokens'

interface CreditLimitCardProps {
  totalLimit?: number;
  usedAmount?: number;
}

export function CreditLimitCard({
  totalLimit = 5000000,
  usedAmount = 1200000,
}: CreditLimitCardProps) {
  const percentageUsed = (usedAmount / totalLimit) * 100
  const available = totalLimit - usedAmount
  const isHighUsage = percentageUsed > 70

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-6 h-full relative group transition-all duration-500",
      isHighUsage ? "glow-red-hover" : "glow-indigo-hover"
    )}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={typography.label}>
            Credit Limit
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className={cn(
              "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border",
              isHighUsage
                ? colors.errorBg
                : colors.successBg
            )}>
              {isHighUsage ? 'High usage' : 'Low usage'}
            </span>
          </div>
        </div>
        <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 group-hover:scale-110 transition-all duration-300">
          <CreditCard className={`${iconSizes.md}`} />
        </div>
      </div>

      <div className="space-y-4">
        <Progress
          value={percentageUsed}
          className="h-3.5 bg-slate-100 dark:bg-slate-850/80 rounded-full overflow-hidden"
          indicatorClassName={cn(
            "transition-all duration-1000 ease-out rounded-full",
            isHighUsage ? "bg-gradient-to-r from-red-500 to-orange-400" : "bg-gradient-to-r from-emerald-500 to-teal-400"
          )}
        />
        
        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className={typography.labelSmall}>Available</span>
            <span className="text-sm font-black text-emerald-500 tracking-tight">{formatRupiah(available)}</span>
          </div>
          <div className="flex flex-col text-right">
            <span className={typography.labelSmall}>Used: {percentageUsed.toFixed(0)}%</span>
            <span className={cn(colors.textPrimary, "text-sm font-black tracking-tight")}>{formatRupiah(usedAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
