'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { 
  ShoppingBag, 
  Utensils, 
  Car, 
  Gamepad2, 
  Settings, 
  AlertTriangle,
  CheckCircle2,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getCardClasses } from '@/lib/design-tokens'

interface CategoryBudgetCardProps {
  category: string
  limit: number
  spent: number
  icon: any
}

export function CategoryBudgetCard({ category, limit, spent, icon: Icon }: CategoryBudgetCardProps) {
  const progress = (spent / limit) * 100
  const remaining = limit - spent
  const isHighUsage = progress >= 90
  const isWarning = progress >= 70 && progress < 90

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-6 md:p-8 backdrop-blur-md transition-all duration-300 group relative overflow-hidden",
      "hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5"
    )}>
      <div className="flex flex-col h-full relative z-10">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={cn(
              "h-12 w-12 rounded-2xl flex items-center justify-center transition-colors",
              isHighUsage ? "bg-red-500/10 text-red-500" : 
              isWarning ? "bg-amber-500/10 text-amber-500" : 
              "bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-blue-500"
            )}>
              <Icon className={`${ICON_SIZES.lg}`} />
            </div>
            <div>
              <h3 className={`${TYPOGRAPHY.h5} uppercase`}>{category}</h3>
              <p className={`${TYPOGRAPHY.label} ${COLORS.textTertiary}`}>Monthly Limit: {formatRupiah(limit)}</p>
            </div>
          </div>
          {isHighUsage && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 animate-pulse">
              <AlertTriangle className={`${ICON_SIZES.xs}`} />
              <span className="text-[8px] font-black uppercase tracking-widest">CRITICAL</span>
            </div>
          )}
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-end justify-between">
            <p className={`${TYPOGRAPHY.h3} text-slate-900 dark:text-slate-100 tabular-nums`}>
              {formatRupiah(spent)}
            </p>
            <p className={cn(
              "text-xs font-black tabular-nums",
              isHighUsage ? "text-red-500" : isWarning ? "text-amber-500" : "text-emerald-500"
            )}>
              {progress.toFixed(0)}%
            </p>
          </div>
          <div className="relative h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
             <div 
              className={cn(
                "h-full transition-all duration-1000 ease-out",
                isHighUsage ? "bg-red-500" : isWarning ? "bg-amber-500" : "bg-emerald-500"
              )}
              style={{ width: `${Math.min(100, progress)}%` }}
             />
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
          <div>
            <p className={`${TYPOGRAPHY.labelSmall} ${COLORS.textMuted}`}>Remaining</p>
            <p className={cn(
              "text-sm font-black tabular-nums",
              isHighUsage ? "text-red-500" : COLORS.textPrimary
            )}>{formatRupiah(remaining)}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:text-blue-500">
             <ChevronRight className={`${ICON_SIZES.md}`} />
          </Button>
        </div>
      </div>
    </div>
  )
}
