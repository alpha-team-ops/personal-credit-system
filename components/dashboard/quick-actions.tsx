'use client'

import { PlusCircle, Banknote, CreditCard, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCardClasses } from '@/lib/design-tokens'

interface QuickActionsProps {
  onAddTransaction?: () => void
  onUpdateCash?: () => void
  onPayBill?: () => void
  onViewBills?: () => void
}

export function QuickActions({
  onAddTransaction,
  onUpdateCash,
  onPayBill,
  onViewBills,
}: QuickActionsProps) {
  const actions = [
    {
      icon: PlusCircle,
      label: 'New Transaction',
      subtitle: 'Record new expense or payment',
      color: 'text-emerald-500 border-emerald-500/15 dark:border-emerald-500/10 bg-emerald-500/5 hover:bg-emerald-500/10',
      onClick: onAddTransaction,
    },
    {
      icon: Banknote,
      label: 'Update Cash Balance',
      subtitle: 'Sync your physical cash',
      color: 'text-indigo-500 border-indigo-500/15 dark:border-indigo-500/10 bg-indigo-500/5 hover:bg-indigo-500/10',
      onClick: onUpdateCash,
    },
    {
      icon: CreditCard,
      label: 'Pay Current Bill',
      subtitle: 'Rp 2.500.000 due now',
      color: 'text-amber-500 border-amber-500/15 dark:border-amber-500/10 bg-amber-500/5 hover:bg-amber-500/10',
      onClick: onPayBill,
    },
    {
      icon: FileText,
      label: 'View All Bills',
      subtitle: '1 active bill, 1 overdue',
      color: 'text-teal-500 border-teal-500/15 dark:border-teal-500/10 bg-teal-500/5 hover:bg-teal-500/10',
      onClick: onViewBills,
    },
  ]

  return (
    <div className={cn(
      getCardClasses('light'),
      "p-6 h-full flex flex-col transition-all duration-500"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em] mb-4">
        Quick Actions
      </h3>

      <div className="flex flex-col gap-3.5">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className={cn(
              "flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-left group active:scale-[0.97]",
              action.color,
              "hover:shadow-md hover:-translate-y-0.5"
            )}
          >
            <div className="flex-shrink-0 p-1.5 rounded-xl bg-current/10 border border-current/20 group-hover:scale-115 transition-all duration-300">
              <action.icon className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">
                {action.label}
              </span>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mt-0.5">
                {action.subtitle}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
