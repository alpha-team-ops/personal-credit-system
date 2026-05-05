'use client'

import { Progress } from '@/components/ui/progress'
import { cn, formatRupiah } from '@/lib/utils'
import { CreditCard } from 'lucide-react'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'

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
    <div className={`${getCardClasses('light')} p-6 h-full relative`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={TYPOGRAPHY.label}>
            Credit Limit
          </p>
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border",
              isHighUsage
                ? COLORS.errorBg
                : COLORS.successBg
            )}>
              {isHighUsage ? 'High usage' : 'Low usage'}
            </span>
          </div>
        </div>
        <CreditCard className={`${ICON_SIZES.md} ${COLORS.info}`} />
      </div>

      <div className="space-y-4">
        <Progress
          value={percentageUsed}
          className="h-8 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden"
          indicatorClassName={cn(
            "transition-all duration-1000 ease-out",
            isHighUsage ? "bg-red-500" : "bg-emerald-500"
          )}
        />
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className={TYPOGRAPHY.labelSmall}>Available</span>
            <span className="text-sm font-black text-emerald-500">{formatRupiah(available)}</span>
          </div>
          <div className="flex flex-col text-right">
            <span className={TYPOGRAPHY.labelSmall}>Used: {percentageUsed.toFixed(0)}%</span>
            <span className={COLORS.textPrimary}>{formatRupiah(usedAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
