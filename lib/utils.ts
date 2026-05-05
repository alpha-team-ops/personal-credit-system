import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Currency Formatting (Indonesian Rupiah)
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Date Formatting
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, 'dd MMM yyyy')
}

export function formatDateWithTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, 'dd MMM yyyy HH:mm')
}

export function formatRelativeTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return formatDistanceToNow(dateObj, { addSuffix: true })
}

// Calculate days between dates
export function daysBetween(from: Date, to: Date): number {
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.floor((to.getTime() - from.getTime()) / msPerDay)
}

// Status badge color mapping
export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    'UNBILLED': 'bg-slate-700 text-slate-100',
    'BILLED': 'bg-yellow-900 text-yellow-100',
    'DUE': 'bg-blue-900 text-blue-100',
    'OVERDUE': 'bg-red-900 text-red-100',
    'LOCKED': 'bg-purple-900 text-purple-100',
    'PAID': 'bg-emerald-900 text-emerald-100',
    'INSTALLMENT_ACTIVE': 'bg-blue-900 text-blue-100',
    'INSTALLMENT_COMPLETED': 'bg-emerald-900 text-emerald-100',
    'FRIENDLY': 'bg-emerald-900 text-emerald-100',
    'REMINDER': 'bg-blue-900 text-blue-100',
    'STRICT': 'bg-yellow-900 text-yellow-100',
    'AGGRESSIVE': 'bg-orange-900 text-orange-100',
    'RECOVERY': 'bg-red-900 text-red-100',
  }
  return colorMap[status] || 'bg-slate-700 text-slate-100'
}
