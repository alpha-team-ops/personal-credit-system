'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { Building2, Smartphone, Banknote, Globe, CreditCard } from 'lucide-react'
import { typography, iconSizes, getAccountTypeIconColor } from '@/lib/design-tokens'
import { CardWrapper } from '@/components/ui/card-wrapper'
import { CardTitle, CardValue, CardLabel, CardBadge } from '@/components/cards/card-title'

interface AccountCardProps {
  id: string;
  name: string;
  type: 'bank' | 'ewallet' | 'cash' | 'virtual';
  balance: number;
  isSelected?: boolean;
  accountNumber?: string;
  updatedAt?: string;
  onClick?: (id: string) => void;
}

export function AccountCard({
  id,
  name,
  type,
  balance,
  isSelected = false,
  accountNumber = '4532',
  updatedAt = '2h ago',
  onClick,
}: AccountCardProps) {
  const getIcon = (type: string) => {
    const iconColor = getAccountTypeIconColor(type)
    switch (type) {
      case 'bank':
        return <Building2 className={`${iconSizes.lg} ${iconColor}`} />
      case 'ewallet':
        return <Smartphone className={`${iconSizes.lg} ${iconColor}`} />
      case 'cash':
        return <Banknote className={`${iconSizes.lg} ${iconColor}`} />
      case 'virtual':
        return <Globe className={`${iconSizes.lg} ${iconColor}`} />
      default:
        return <CreditCard className={`${iconSizes.lg} ${iconColor}`} />
    }
  }

  const getTypeStyles = (type: string) => {
    const styles: Record<string, { label: string; variant: 'info' | 'warning' | 'success' | 'error' | 'secondary'; bg: string }> = {
      'bank': { label: 'BANK', variant: 'info', bg: 'bg-blue-500/10' },
      'ewallet': { label: 'E-WALLET', variant: 'warning', bg: 'bg-amber-500/10' },
      'cash': { label: 'PHYSICAL', variant: 'success', bg: 'bg-emerald-500/10' },
      'virtual': { label: 'VIRTUAL', variant: 'info', bg: 'bg-indigo-500/10' },
    }
    return styles[type] || { label: 'ACCOUNT', variant: 'secondary' as const, bg: 'bg-slate-500/10' }
  }

  const style = getTypeStyles(type)

  return (
    <CardWrapper
      interactive
      variant={isSelected ? 'elevated' : 'default'}
      className={cn(
        'p-6 flex flex-col h-full cursor-pointer relative overflow-hidden group',
        isSelected && 'ring-2 ring-blue-500 dark:ring-blue-400 border-blue-400 dark:border-blue-500'
      )}
      onClick={() => onClick?.(id)}
    >
      <div className="flex items-start justify-between mb-6 relative z-10">
        <CardTitle icon={
          <div className={cn(style.bg, 'p-2.5 rounded-xl group-hover:scale-110 transition-transform')}>
            {getIcon(type)}
          </div>
        }>
          {name}
          <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
            {style.label}
          </span>
        </CardTitle>
      </div>

      <div className="space-y-4 flex-1">
        <div>
          <CardLabel>Account Balance</CardLabel>
          <CardValue size="lg" color="success">{formatRupiah(balance)}</CardValue>
        </div>

        <div className="pt-4 border-t border-slate-100/50 dark:border-slate-700/30">
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Card Number</span>
              <code className="font-mono font-bold text-slate-900 dark:text-slate-100">•••• {accountNumber}</code>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Updated</span>
              <span className="text-slate-600 dark:text-slate-300">{updatedAt}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100/50 dark:border-slate-700/30">
        <CardBadge variant={style.variant}>{style.label}</CardBadge>
      </div>
    </CardWrapper>
  )
}
