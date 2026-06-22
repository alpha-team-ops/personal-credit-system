'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { typography } from '@/lib/design-tokens'
import { CardWrapper } from '@/components/ui/card-wrapper'
import { CardTitle, CardLabel } from '@/components/cards/card-title'
import { TrendingUp, Calendar, BarChart3, PieChart, LineChart } from 'lucide-react'

export default function AnalyticsPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6 sm:space-y-8 pb-24 sm:pb-10 px-0 sm:px-0">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div>
          <h1 className={typography.pageTitle}>Analytics & Insights</h1>
          <p className={typography.pageSubtitle}>
            Track your spending patterns and financial trends
          </p>
        </div>
      </div>

      {/* PERIOD SELECTOR */}
      <div className="flex flex-wrap gap-3">
        {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year'].map((period) => (
          <button
            key={period}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-900 dark:text-slate-100 font-bold text-sm transition-all"
          >
            {period}
          </button>
        ))}
      </div>

      {/* ANALYTICS CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Spending Analytics */}
        <CardWrapper interactive variant="elevated" className="p-6">
          <CardTitle icon={<BarChart3 className="w-5 h-5" />}>
            Total Spending
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              This Month
            </span>
          </CardTitle>
          <div className="mt-4">
            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">Rp 12.5M</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">↓ 8% from last month</p>
          </div>
        </CardWrapper>

        {/* Average Daily Spending */}
        <CardWrapper interactive variant="elevated" className="p-6">
          <CardTitle icon={<LineChart className="w-5 h-5" />}>
            Daily Average
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              Daily Transactions
            </span>
          </CardTitle>
          <div className="mt-4">
            <p className="text-2xl font-black text-blue-600 dark:text-blue-400">Rp 415K</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">30 transactions</p>
          </div>
        </CardWrapper>

        {/* Budget Compliance */}
        <CardWrapper interactive variant="elevated" className="p-6">
          <CardTitle icon={<PieChart className="w-5 h-5" />}>
            Budget Compliance
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              Overall Budget
            </span>
          </CardTitle>
          <div className="mt-4">
            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">72%</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Within limits</p>
          </div>
        </CardWrapper>

        {/* Top Category */}
        <CardWrapper interactive variant="elevated" className="p-6">
          <CardTitle icon={<TrendingUp className="w-5 h-5" />}>
            Top Category
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              Highest Spending
            </span>
          </CardTitle>
          <div className="mt-4">
            <p className="text-2xl font-black text-amber-600 dark:text-amber-400">Food</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Rp 3.2M (26%)</p>
          </div>
        </CardWrapper>
      </div>

      {/* CHARTS SECTION - COMING SOON */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <CardWrapper className="p-6 h-80 bg-slate-100/50 dark:bg-slate-900/30 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 mx-auto text-slate-400 dark:text-slate-600 mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-bold">Spending Chart</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Coming Soon</p>
          </div>
        </CardWrapper>

        <CardWrapper className="p-6 h-80 bg-slate-100/50 dark:bg-slate-900/30 flex items-center justify-center">
          <div className="text-center">
            <LineChart className="w-12 h-12 mx-auto text-slate-400 dark:text-slate-600 mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-bold">Trend Analysis</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Coming Soon</p>
          </div>
        </CardWrapper>
      </div>

      {/* CATEGORY BREAKDOWN */}
      <CardWrapper className="p-6">
        <CardTitle>Spending by Category</CardTitle>
        <div className="mt-6 space-y-4">
          {[
            { name: 'Food & Dining', amount: 'Rp 3.2M', percent: 26, color: 'bg-amber-600' },
            { name: 'Shopping', amount: 'Rp 2.8M', percent: 22, color: 'bg-blue-600' },
            { name: 'Transportation', amount: 'Rp 2.1M', percent: 17, color: 'bg-emerald-600' },
            { name: 'Entertainment', amount: 'Rp 1.9M', percent: 15, color: 'bg-purple-600' },
            { name: 'Utilities', amount: 'Rp 1.8M', percent: 14, color: 'bg-indigo-600' },
            { name: 'Others', amount: 'Rp 0.7M', percent: 6, color: 'bg-slate-600' },
          ].map((category) => (
            <div key={category.name}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{category.name}</span>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900 dark:text-slate-100">{category.amount}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{category.percent}%</p>
                </div>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${category.color}`}
                  style={{ width: `${category.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardWrapper>
    </div>
  )
}
