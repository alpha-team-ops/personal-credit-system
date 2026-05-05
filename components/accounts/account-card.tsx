'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { Building2, Smartphone, Banknote, Globe, CreditCard } from 'lucide-react'
import { TYPOGRAPHY, COLORS, ICON_SIZES, getAccountTypeIconColor, getCardClasses } from '@/lib/design-tokens'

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
        return <Building2 className={`${ICON_SIZES.lg} ${iconColor}`} />
      case 'ewallet':
        return <Smartphone className={`${ICON_SIZES.lg} ${iconColor}`} />
      case 'cash':
        return <Banknote className={`${ICON_SIZES.lg} ${iconColor}`} />
      case 'virtual':
        return <Globe className={`${ICON_SIZES.lg} ${iconColor}`} />
      default:
        return <CreditCard className={`${ICON_SIZES.lg} ${iconColor}`} />
    }
  }

  const getTypeStyles = (type: string) => {
    const styles: Record<string, { label: string; color: string; bg: string; border: string }> = {
      'bank': { 
        label: 'BANK', 
        color: 'text-blue-500', 
        bg: 'bg-blue-500/10', 
        border: 'border-blue-500/20' 
      },
      'ewallet': { 
        label: 'E-WALLET', 
        color: 'text-orange-500', 
        bg: 'bg-orange-500/10', 
        border: 'border-orange-500/20' 
      },
      'cash': { 
        label: 'PHYSICAL', 
        color: 'text-emerald-500', 
        bg: 'bg-emerald-500/10', 
        border: 'border-emerald-500/20' 
      },
      'virtual': { 
        label: 'VIRTUAL', 
        color: 'text-purple-500', 
        bg: 'bg-purple-500/10', 
        border: 'border-purple-500/20' 
      },
    }
    return styles[type] || { label: 'ACCOUNT', color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20' }
  }

  const style = getTypeStyles(type)

  return (
    <div
      onClick={() => onClick?.(id)}
      className={cn(
        getCardClasses('light'),
        "p-6 relative overflow-hidden group flex flex-col h-full cursor-pointer transition-all",
        isSelected 
          ? 'ring-2 ring-blue-500 border-blue-500' 
          : 'hover:border-slate-300 dark:hover:border-slate-600'
      )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col">
          <p className={TYPOGRAPHY.label}>{style.label}</p>
          <h3 className={TYPOGRAPHY.h4}>{name}</h3>
        </div>
        <div className={cn(style.bg, style.border, "p-2 rounded-lg border")}>
          {getIcon(type)}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <p className={TYPOGRAPHY.labelSmall}>Account Balance</p>
          <p className="text-xl font-black text-emerald-500 tabular-nums">{formatRupiah(balance)}</p>
        </div>
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-center">
            <span className={TYPOGRAPHY.caption}>•••• {accountNumber}</span>
            <span className={COLORS.textMuted}>{updatedAt}</span>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <span className={cn(
          "text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded border",
          style.bg,
          style.border,
          style.color
        )}>
          {style.label}
        </span>
      </div>
    </div>
  )
}
