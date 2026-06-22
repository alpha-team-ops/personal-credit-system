'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { 
  ChevronRight, 
  Clock,
  CheckCircle2,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { typography, iconSizes } from '@/lib/design-tokens'
import { CardWrapper, CardContent, CardFooter } from '@/components/ui/card-wrapper'
import { CardTitle, CardValue, CardLabel, CardBadge, CardGrid, CardStat } from '@/components/cards/card-title'

interface GoalCardProps {
  id: string
  name: string
  targetAmount: number
  currentSaved: number
  monthlyAllocation: number
  icon: React.ElementType
  deadline?: Date | null
  color: string
}

export function GoalCard({
  id, name, targetAmount, currentSaved, monthlyAllocation, icon: Icon, deadline, color
}: GoalCardProps) {
  const progress = Math.min(100, (currentSaved / targetAmount) * 100)
  const remaining = targetAmount - currentSaved
  const monthsToGoal = monthlyAllocation > 0 ? Math.ceil(remaining / monthlyAllocation) : null
  const isComplete = progress >= 100

  const getProgressColor = () => {
    if (progress >= 75) return 'success'
    if (progress >= 40) return 'warning'
    return 'primary'
  }

  const targetDate = monthsToGoal
    ? new Date(Date.now() + monthsToGoal * 30 * 24 * 60 * 60 * 1000)
    : null

  return (
    <CardWrapper interactive variant="elevated" className="p-8 relative overflow-hidden group flex flex-col h-full">
      <div className={cn(
        "absolute -right-8 -top-8 w-40 h-40 rounded-full blur-[60px] opacity-5 group-hover:opacity-10 transition-opacity",
        color
      )} />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-8">
          <CardTitle icon={
            <div className={cn(
              'h-14 w-14 rounded-2xl flex items-center justify-center shadow-lg text-white',
              color
            )}>
              <Icon className={iconSizes.xl} />
            </div>
          }>
            {name}
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              Target: {formatRupiah(targetAmount)}
            </span>
          </CardTitle>
          {isComplete ? (
            <CardBadge variant="success" icon={<CheckCircle2 className={iconSizes.xs} />}>
              Completed
            </CardBadge>
          ) : (
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
              <Settings className={iconSizes.md} />
            </Button>
          )}
        </div>

        <CardContent className="mb-8">
          <div className="flex items-end justify-between mb-4">
            <div>
              <CardLabel>Saved</CardLabel>
              <CardValue size="lg">{formatRupiah(currentSaved)}</CardValue>
            </div>
            <div className="text-right">
              <CardLabel>Progress</CardLabel>
              <CardValue size="lg" color={getProgressColor()}>
                {progress.toFixed(0)}%
              </CardValue>
            </div>
          </div>

          <div className="relative h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-700/30">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-1000 ease-out shadow-lg',
                progress >= 75 ? 'bg-emerald-600 shadow-emerald-500/30' :
                progress >= 40 ? 'bg-amber-600 shadow-amber-500/30' :
                'bg-blue-600 shadow-blue-500/30'
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>

        <CardGrid columns={2} className="mb-8 py-6 border-t border-b border-slate-100/50 dark:border-slate-700/30">
          <CardStat 
            label="Remaining" 
            value={formatRupiah(remaining)} 
            className="space-y-2"
          />
          <CardStat 
            label="Monthly Allocation" 
            value={`+${formatRupiah(monthlyAllocation)}`}
            className="space-y-2"
          />
        </CardGrid>

        {monthsToGoal && !isComplete && (
          <CardFooter border={false} className="mt-auto pt-6 border-t border-slate-100/50 dark:border-slate-700/30 flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="h-9 w-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                <Clock className={iconSizes.md} />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Est. Completion</p>
                <p className="text-xs font-black text-slate-900 dark:text-slate-100">
                  In <span className="text-blue-600 dark:text-blue-400">{monthsToGoal} months</span>
                  {targetDate && (
                    <span className="text-slate-500 ml-1">
                      ({targetDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})
                    </span>
                  )}
                </p>
              </div>
            </div>
            <ChevronRight className={cn(iconSizes.md, 'text-slate-400 hidden sm:block')} />
          </CardFooter>
        )}
      </div>
    </CardWrapper>
  )
}
