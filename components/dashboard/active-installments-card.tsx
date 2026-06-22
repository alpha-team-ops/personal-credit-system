'use client'

import { Progress } from '@/components/ui/progress'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { typography, colors, getCardClasses } from '@/lib/design-tokens'

interface Installment {
  id: string;
  name: string;
  currentMonth: number;
  months: number;
  nextPaymentDate: Date;
  nextPaymentAmount: number;
}

interface ActiveInstallmentsCardProps {
  installments?: Installment[];
}

export function ActiveInstallmentsCard({
  installments = [
    {
      id: 'inst-1',
      name: 'MacBook Pro',
      currentMonth: 3,
      months: 6,
      nextPaymentDate: new Date('2026-05-15'),
      nextPaymentAmount: 2140000,
    },
    {
      id: 'inst-2',
      name: 'Kursi Ergonomis',
      currentMonth: 1,
      months: 3,
      nextPaymentDate: new Date('2026-05-20'),
      nextPaymentAmount: 1500000,
    },
  ],
}: ActiveInstallmentsCardProps) {
  return (
    <div className={cn(
      getCardClasses('light'),
      "p-5 sm:p-6 backdrop-blur-md h-full flex flex-col"
    )}>
      <h3 className={`${typography.label} mb-6`}>
        Active Installments
      </h3>

      {installments.length > 0 ? (
        <div className="space-y-8 sm:space-y-6">
          {installments.map((inst) => {
            const progress = (inst.currentMonth / inst.months) * 100
            return (
              <div key={inst.id} className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className={`${typography.body} ${colors.textPrimary} truncate`}>
                    {inst.name}
                  </span>
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-widest flex-shrink-0">
                    ON TRACK
                  </span>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className={colors.textTertiary}>UPPERCASE {inst.currentMonth}/{inst.months} MONTHS</span>
                    <span className={colors.textSecondary}>{progress.toFixed(0)}%</span>
                  </div>
                  <Progress value={progress} className="h-1.5 bg-slate-100 dark:bg-slate-800" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className={`${typography.captionSmall} ${colors.textTertiary}`}>Next Payment</span>
                  <span className={`text-[10px] sm:text-[11px] font-bold ${colors.textSecondary}`}>
                    {formatDate(inst.nextPaymentDate)} — {formatRupiah(inst.nextPaymentAmount)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-slate-500">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm font-bold">No active installments</p>
        </div>
      )}

      <div className="mt-auto pt-8 sm:pt-6">
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] uppercase font-bold py-5 sm:py-2"
        >
          <Link href="/installments">View All Installments</Link>
        </Button>
      </div>
    </div>
  )
}
