'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  AlertTriangle,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { typography, iconSizes } from '@/lib/design-tokens'
import { CardWrapper, CardHeader, CardContent, CardFooter } from '@/components/ui/card-wrapper'
import { CardTitle, CardValue, CardLabel, CardBadge } from '@/components/cards/card-title'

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

  const getProgressColor = () => {
    if (isHighUsage) return 'error'
    if (isWarning) return 'warning'
    return 'success'
  }

  const getIconBg = () => {
    if (isHighUsage) return 'bg-red-500/10 text-red-600 dark:text-red-400'
    if (isWarning) return 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
    return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform'
  }

  const getStatusBadge = () => {
    if (isHighUsage) return 'error'
    if (isWarning) return 'warning'
    return 'secondary'
  }

  return (
    <CardWrapper interactive variant="elevated" className="p-6 md:p-8 relative overflow-hidden group flex flex-col h-full">
      <CardHeader border className="mb-6">
        <CardTitle icon={
          <div className={cn(getIconBg(), 'p-2.5 rounded-xl')}>
            <Icon className={iconSizes.lg} />
          </div>
        }>
          {category}
          <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
            Monthly Limit: {formatRupiah(limit)}
          </span>
        </CardTitle>
        {isHighUsage && (
          <CardBadge variant="error" icon={<AlertTriangle className={iconSizes.xs} />} animated>
            CRITICAL
          </CardBadge>
        )}
      </CardHeader>

      <CardContent className="mb-8 space-y-4 flex-1">
        <div className="flex items-end justify-between">
          <CardValue size="lg">{formatRupiah(spent)}</CardValue>
          <CardValue size="md" color={getProgressColor()}>{progress.toFixed(0)}%</CardValue>
        </div>

        <div className="relative h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-700/30">
          <div 
            className={cn(
              'h-full transition-all duration-1000 ease-out shadow-lg',
              isHighUsage ? 'bg-red-600 shadow-red-500/20' :
              isWarning ? 'bg-amber-600 shadow-amber-500/20' :
              'bg-emerald-600 shadow-emerald-500/20'
            )}
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      </CardContent>

      <CardFooter border className="mt-auto pt-6 flex items-center justify-between">
        <div>
          <CardLabel>Remaining</CardLabel>
          <CardValue size="md" color={isHighUsage ? 'error' : 'primary'}>
            {formatRupiah(remaining)}
          </CardValue>
        </div>
        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800/50 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
          <ChevronRight className={iconSizes.md} />
        </Button>
      </CardFooter>
    </CardWrapper>
  )
}
