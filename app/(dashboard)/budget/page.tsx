'use client'

import { useState } from 'react'
import { BudgetSummary } from '@/components/budget/budget-summary'
import { CategoryBudgetCard } from '@/components/budget/category-budget-card'
import { BudgetAlertList } from '@/components/budget/budget-alert-list'
import { SetBudgetModal } from '@/components/budget/set-budget-modal'
import { 
  Plus, 
  Settings2, 
  BarChart3, 
  Download, 
  ChevronRight,
  ShoppingBag,
  Utensils,
  Car,
  Gamepad2,
  Tv,
  Zap,
  Bot
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const MOCK_CATEGORIES = [
  { category: 'Makanan & Groceries', limit: 3500000, spent: 2800000, icon: Utensils },
  { category: 'Transport & Fuel', limit: 1000000, spent: 450000, icon: Car },
  { category: 'Entertainment', limit: 1500000, spent: 1420000, icon: Gamepad2 },
  { category: 'Shopping', limit: 2000000, spent: 1850000, icon: ShoppingBag },
  { category: 'Subscriptions', limit: 500000, spent: 420000, icon: Tv },
]

const MOCK_ALERTS = [
  { 
    id: '1', 
    type: 'CRITICAL' as const, 
    title: 'Entertainment Limit Reached', 
    description: 'You have used 95% of your entertainment budget. Only Rp 80.000 remaining for the next 12 days.',
    category: 'Entertainment'
  },
  { 
    id: '2', 
    type: 'WARNING' as const, 
    title: 'High Spending in Shopping', 
    description: 'Shopping expenses are 15% higher than last month at this same date.',
    category: 'Shopping'
  },
  { 
    id: '3', 
    type: 'INFO' as const, 
    title: 'Smart Saving Opportunity', 
    description: 'Your transport spending is unusually low. You can reallocate Rp 300.000 to your savings goal.',
    category: 'Transport'
  },
]

export default function BudgetPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      <SetBudgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={() => {}} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Smart Budgeting</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Control your spending limits per category</p>
        </div>
        <div className="flex items-center gap-3">
           <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest px-6 bg-white dark:bg-slate-900/50 backdrop-blur-sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
           </Button>
           <Button 
            onClick={() => setIsModalOpen(true)}
            className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20"
           >
              <Settings2 className="h-4 w-4 mr-2" />
              Configure Budget
           </Button>
        </div>
      </div>

      {/* Summary Section */}
      <BudgetSummary 
        totalBudget={8500000} 
        totalSpent={6940000} 
        daysRemaining={12} 
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Category Grid */}
        <div className="xl:col-span-2 space-y-8">
           <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Category Distribution</h2>
              <div className="h-px flex-1 mx-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
              <Button variant="ghost" className="text-[10px] font-black text-blue-500 uppercase tracking-widest">
                 View History
              </Button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_CATEGORIES.map((cat, idx) => (
                <CategoryBudgetCard key={idx} {...cat} />
              ))}
              <div className="rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-8 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                 <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors mb-4">
                    <Plus className="h-6 w-6" />
                 </div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Add Category</p>
              </div>
           </div>
        </div>

        {/* Alerts & Smart Insights */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Live Alerts</h2>
            <div className="h-px flex-1 ml-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
          </div>
          <BudgetAlertList alerts={MOCK_ALERTS} />

          {/* Quick Tip Card */}
          <div className="rounded-3xl p-8 bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 relative overflow-hidden group">
             <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform">
                <Zap className="h-24 w-24" />
             </div>
             <p className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-4">Smart Tip</p>
             <p className="text-sm font-black tracking-tight leading-relaxed">
                You spend 40% of your budget in the first week. Try setting weekly limits to spread your liquidity better.
             </p>
             <Button variant="ghost" className="mt-6 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-[9px] uppercase tracking-widest w-full border border-white/20">
                Setup Weekly Limits
             </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
