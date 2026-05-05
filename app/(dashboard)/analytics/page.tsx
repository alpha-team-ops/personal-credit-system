'use client'

import { useState } from 'react'
import { BehaviorScore } from '@/components/analytics/behavior-score'
import { SpendingDistribution } from '@/components/analytics/spending-distribution'
import { CreditHealth } from '@/components/analytics/credit-health'
import { InsightsGrid } from '@/components/analytics/insights-grid'
import { 
  BarChart3, 
  Calendar, 
  ChevronDown, 
  Filter, 
  Download,
  Share2,
  Clock,
  CheckCircle2,
  TrendingUp,
  CreditCard
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const MOCK_SCORE_FACTORS = [
  { label: 'On-time Payment', value: '100%', status: 'OPTIMAL' as const, icon: Clock },
  { label: 'Credit Utilization', value: '42%', status: 'GOOD' as const, icon: CreditCard },
  { label: 'Late Charges', value: 'Rp 0', status: 'OPTIMAL' as const, icon: CheckCircle2 },
  { label: 'Limit Growth', value: '+15%', status: 'GOOD' as const, icon: TrendingUp },
]

const MOCK_CATEGORY_DATA = [
  { name: 'Shopping', value: 4500000 },
  { name: 'Food & Beverage', value: 2800000 },
  { name: 'Transport', value: 1200000 },
  { name: 'Entertainment', value: 950000 },
  { name: 'Services', value: 1500000 },
  { name: 'Others', value: 500000 },
]

const MOCK_MONTHLY_DATA = [
  { month: 'Nov', amount: 8500000 },
  { month: 'Dec', amount: 12400000 },
  { month: 'Jan', amount: 9200000 },
  { month: 'Feb', amount: 7800000 },
  { month: 'Mar', amount: 10500000 },
  { month: 'Apr', amount: 9800000 },
]

const MOCK_CASHFLOW_DATA = [
  { date: '01 Apr', income: 15000000, expense: 800000 },
  { date: '05 Apr', income: 15000000, expense: 2500000 },
  { date: '10 Apr', income: 15000000, expense: 4200000 },
  { date: '15 Apr', income: 15000000, expense: 6800000 },
  { date: '20 Apr', income: 15000000, expense: 8100000 },
  { date: '25 Apr', income: 15000000, expense: 9500000 },
  { date: '30 Apr', income: 15000000, expense: 9800000 },
]

const MOCK_UTILIZATION_DATA = [
  { month: 'Nov', value: 35 },
  { month: 'Dec', value: 58 },
  { month: 'Jan', value: 42 },
  { month: 'Feb', value: 28 },
  { month: 'Mar', value: 45 },
  { month: 'Apr', value: 42 },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('Last 30 Days')

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Insights & Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Analyze patterns and optimize your credit behavior</p>
        </div>
        <div className="flex items-center gap-3">
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest px-6 bg-white dark:bg-slate-900/50">
                    <Calendar className="h-4 w-4 mr-2" />
                    {timeRange}
                    <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
                 </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-xl border-slate-200 dark:border-slate-800">
                 <DropdownMenuItem onClick={() => setTimeRange('Last 7 Days')} className="text-[10px] font-black uppercase tracking-widest">Last 7 Days</DropdownMenuItem>
                 <DropdownMenuItem onClick={() => setTimeRange('Last 30 Days')} className="text-[10px] font-black uppercase tracking-widest">Last 30 Days</DropdownMenuItem>
                 <DropdownMenuItem onClick={() => setTimeRange('Last 6 Months')} className="text-[10px] font-black uppercase tracking-widest">Last 6 Months</DropdownMenuItem>
              </DropdownMenuContent>
           </DropdownMenu>
           <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl border-slate-200 dark:border-slate-700">
              <Download className="h-4 w-4" />
           </Button>
           <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl border-slate-200 dark:border-slate-700">
              <Share2 className="h-4 w-4" />
           </Button>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 gap-10">
        {/* Behavior Score Gauge */}
        <BehaviorScore score={82} factors={MOCK_SCORE_FACTORS} />

        {/* Spending Distribution Charts */}
        <SpendingDistribution 
          categoryData={MOCK_CATEGORY_DATA}
          monthlyData={MOCK_MONTHLY_DATA}
          comparison={{ percentage: 12, isUp: true, period: 'last month' }}
        />

        {/* Credit Health & Cashflow */}
        <CreditHealth 
          incomeVsExpenseData={MOCK_CASHFLOW_DATA}
          utilizationData={MOCK_UTILIZATION_DATA}
        />

        {/* Insights & Projections Grid */}
        <div className="space-y-8">
           <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Deep Insights & Projections</h2>
              <div className="h-px flex-1 mx-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
           </div>
           <InsightsGrid 
            topMerchant={{ name: 'Tokopedia', count: 12, total: 4500000 }}
            projection={{ month: 'December', estimatedAmount: 14200000 }}
           />
        </div>
      </div>
    </div>
  )
}
