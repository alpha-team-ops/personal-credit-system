'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface CardWrapperProps {
  children: ReactNode
  className?: string
  interactive?: boolean
  variant?: 'default' | 'elevated' | 'outlined'
}

/**
 * Standardized Card Wrapper Component
 * Provides consistent card styling across all components
 * Supports three variants: default (modern soft), elevated (with shadow), outlined
 */
export function CardWrapper({
  children,
  className,
  interactive = false,
  variant = 'default',
}: CardWrapperProps) {
  const baseStyles = 'rounded-xl border transition-all duration-300 ease-out'

  const variantStyles = {
    default:
      'bg-white/95 dark:bg-slate-800/40 border-blue-200/40 dark:border-blue-500/10 backdrop-blur-md',
    elevated:
      'bg-white/98 dark:bg-slate-800/60 border-blue-300/30 dark:border-blue-500/15 shadow-sm shadow-slate-900/5 dark:shadow-slate-900/30 backdrop-blur-md',
    outlined:
      'bg-transparent border-blue-300/50 dark:border-blue-500/20 backdrop-blur-none',
  }

  const interactiveStyles = interactive
    ? 'cursor-pointer hover:shadow-[0_8px_24px_-8px_rgba(79,70,229,0.1)] dark:hover:shadow-[0_8px_24px_-8px_rgba(129,140,248,0.15)] hover:border-blue-300/60 dark:hover:border-blue-500/20 hover:-translate-y-0.5'
    : ''

  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        interactiveStyles,
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
  border?: boolean
}

export function CardHeader({ children, className, border = false }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-start justify-between',
        border && 'pb-4 border-b border-slate-100/50 dark:border-slate-700/30',
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardContentProps {
  children: ReactNode
  className?: string
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn('space-y-4', className)}>{children}</div>
}

interface CardFooterProps {
  children: ReactNode
  className?: string
  border?: boolean
}

export function CardFooter({ children, className, border = true }: CardFooterProps) {
  return (
    <div
      className={cn(
        border && 'pt-4 border-t border-slate-100/50 dark:border-slate-700/30',
        'flex items-center justify-between gap-4',
        className
      )}
    >
      {children}
    </div>
  )
}
