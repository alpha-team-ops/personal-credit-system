'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar, X } from 'lucide-react'

interface TransactionFiltersProps {
  dateRange?: string;
  state?: string;
  type?: string;
  onDateRangeChange?: (value: string) => void;
  onStateChange?: (value: string) => void;
  onTypeChange?: (value: string) => void;
  onReset?: () => void;
}

export function TransactionFilters({
  dateRange = 'all',
  state = 'all',
  type = 'all',
  onDateRangeChange,
  onStateChange,
  onTypeChange,
  onReset,
}: TransactionFiltersProps) {
  const isFiltered = dateRange !== 'all' || state !== 'all' || type !== 'all'

  return (
    <div className={cn(
      "rounded-2xl p-6 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-end">
        {/* Date Range */}
        <div className="flex-1 w-full lg:min-w-[200px]">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2.5">Date Range</label>
          <Select value={dateRange} onValueChange={onDateRangeChange}>
            <SelectTrigger className={cn(
              "h-11 rounded-xl font-bold text-sm transition-all duration-200",
              "bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50",
              "border-slate-200 dark:border-slate-700/50",
              "text-slate-900 dark:text-slate-100"
            )}>
              <Calendar className="h-4 w-4 mr-2.5 text-emerald-500 shrink-0" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl">
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* State */}
        <div className="flex-1 w-full lg:min-w-[200px]">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2.5">Transaction Status</label>
          <Select value={state} onValueChange={onStateChange}>
            <SelectTrigger className={cn(
              "h-11 rounded-xl font-bold text-sm transition-all duration-200",
              "bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50",
              "border-slate-200 dark:border-slate-700/50",
              "text-slate-900 dark:text-slate-100"
            )}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="UNBILLED">Unbilled</SelectItem>
              <SelectItem value="BILLED">Billed</SelectItem>
              <SelectItem value="DUE">Due</SelectItem>
              <SelectItem value="PAID">Paid</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Type */}
        <div className="flex-1 w-full lg:min-w-[200px]">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2.5">Transaction Type</label>
          <Select value={type} onValueChange={onTypeChange}>
            <SelectTrigger className={cn(
              "h-11 rounded-xl font-bold text-sm transition-all duration-200",
              "bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50",
              "border-slate-200 dark:border-slate-700/50",
              "text-slate-900 dark:text-slate-100"
            )}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="debit">Debit (Spending)</SelectItem>
              <SelectItem value="credit">Credit (Income)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reset Button */}
        {isFiltered && (
          <Button
            variant="outline"
            onClick={onReset}
            className={cn(
              "h-11 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-200",
              "border-red-500/20 light:border-red-500/20 text-red-500 hover:bg-red-500/10 hover:text-red-600"
            )}
          >
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  )
}
