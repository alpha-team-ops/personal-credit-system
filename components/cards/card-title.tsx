'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import { typography, colors } from '@/lib/design-tokens'

interface CardTitleProps {
  children: ReactNode
  subtitle?: ReactNode
  className?: string
  icon?: ReactNode
}

export function CardTitle({
  children,
  subtitle,
  className,
  icon,
}: CardTitleProps) {
  return (
    <div className="flex items-start gap-4">
      {icon && (
        <div className="flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className={cn(typography.cardTitle, className)}>
          {children}
        </h3>
        {subtitle && (
          <p className={cn(typography.cardSubtitle, colors.textTertiary, 'mt-1')}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

interface CardLabelProps {
  children: ReactNode
  className?: string
}

export function CardLabel({ children, className }: CardLabelProps) {
  return (
    <p className={cn(typography.label, colors.textMuted, 'uppercase tracking-wider', className)}>
      {children}
    </p>
  )
}

interface CardValueProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'success' | 'error' | 'warning' | 'muted'
}

export function CardValue({
  children,
  className,
  size = 'md',
  color = 'primary',
}: CardValueProps) {
  const sizeStyles = {
    sm: 'text-sm font-black',
    md: 'text-lg font-black',
    lg: 'text-2xl font-black',
    xl: 'text-3xl font-black',
  }

  const colorStyles = {
    primary: 'text-slate-900 dark:text-slate-100',
    success: 'text-emerald-600 dark:text-emerald-400',
    error: 'text-red-600 dark:text-red-400',
    warning: 'text-amber-600 dark:text-amber-400',
    muted: colors.textSecondary,
  }

  return (
    <p className={cn(sizeStyles[size], colorStyles[color], 'tabular-nums', className)}>
      {children}
    </p>
  )
}

interface CardBadgeProps {
  children: ReactNode
  variant?: 'success' | 'error' | 'warning' | 'info' | 'secondary'
  className?: string
  icon?: ReactNode
  animated?: boolean
}

export function CardBadge({
  children,
  variant = 'secondary',
  className,
  icon,
  animated = false,
}: CardBadgeProps) {
  const variantStyles = {
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-300/30 dark:border-emerald-500/30',
    error: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-300/30 dark:border-red-500/30',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300/30 dark:border-amber-500/30',
    info: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-300/30 dark:border-blue-500/30',
    secondary: 'bg-slate-200/50 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300 border-slate-300/50 dark:border-slate-600/50',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border',
        'text-[9px] font-black uppercase tracking-widest',
        variantStyles[variant],
        animated && 'animate-pulse',
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </div>
  )
}

interface CardGridProps {
  children: ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

export function CardGrid({ children, columns = 3, className }: CardGridProps) {
  const colStyles = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  }

  return (
    <div
      className={cn(
        'grid gap-4 md:gap-6',
        colStyles[columns],
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardStatProps {
  label: ReactNode
  value: ReactNode
  className?: string
}

export function CardStat({ label, value, className }: CardStatProps) {
  return (
    <div className={cn('space-y-1', className)}>
      <CardLabel>{label}</CardLabel>
      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
        {value}
      </p>
    </div>
  )
}
