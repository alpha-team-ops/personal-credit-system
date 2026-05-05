'use client'

import { PlusCircle, Banknote, CreditCard, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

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
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      onClick: onAddTransaction,
    },
    {
      icon: Banknote,
      label: 'Update Cash Balance',
      subtitle: 'Sync your physical cash',
      color: 'text-slate-500 bg-slate-500/5 border-slate-200 dark:border-slate-700',
      onClick: onUpdateCash,
    },
    {
      icon: CreditCard,
      label: 'Pay Current Bill',
      subtitle: 'Rp 2.500.000 due now',
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      onClick: onPayBill,
    },
    {
      icon: FileText,
      label: 'View All Bills',
      subtitle: '1 active bill, 1 overdue',
      color: 'text-slate-500 bg-slate-500/5 border-slate-200 dark:border-slate-700',
      onClick: onViewBills,
    },
  ]

  return (
    <div className={cn(
      "rounded-2xl p-6 backdrop-blur-md border h-full",
      "bg-white dark:bg-slate-900/70",
      "border-slate-200 dark:border-slate-700"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">
        Quick Actions
      </h3>

      <div className="flex flex-col gap-3">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className={cn(
              "flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left group active:scale-[0.98]",
              action.color,
              "hover:shadow-md"
            )}
          >
            <div className="flex-shrink-0">
              <action.icon className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {action.label}
              </span>
              <span className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                {action.subtitle}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
