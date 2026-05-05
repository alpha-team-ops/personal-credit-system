'use client'

import { useState } from 'react'
import { GoalCard } from '@/components/goals/goal-card'
import { CreateGoalModal } from '@/components/goals/create-goal-modal'
import { cn, formatRupiah } from '@/lib/utils'
import {
  Shield,
  Plane,
  Bike,
  Target,
  Plus,
  TrendingUp,
  Zap,
  BarChart2,
  Clock,
  CheckCircle2,
  Home,
  Landmark
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const MOCK_GOALS = [
  {
    id: 'g1',
    name: 'Dana Darurat',
    targetAmount: 10000000,
    currentSaved: 6000000,
    monthlyAllocation: 1000000,
    icon: Shield,
    color: 'bg-emerald-500',
    deadline: null,
  },
  {
    id: 'g2',
    name: 'Liburan Jepang',
    targetAmount: 20000000,
    currentSaved: 5000000,
    monthlyAllocation: 1500000,
    icon: Plane,
    color: 'bg-blue-500',
    deadline: null,
  },
  {
    id: 'g3',
    name: 'Beli Motor',
    targetAmount: 30000000,
    currentSaved: 3000000,
    monthlyAllocation: 800000,
    icon: Bike,
    color: 'bg-amber-500',
    deadline: null,
  },
]

export default function GoalsPage() {
  const [goals, setGoals] = useState(MOCK_GOALS)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const totalSaved = goals.reduce((s, g) => s + g.currentSaved, 0)
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0)
  const overallProgress = (totalSaved / totalTarget) * 100
  const totalMonthlyAllocation = goals.reduce((s, g) => s + g.monthlyAllocation, 0)

  const handleSave = (newGoal: any) => {
    setGoals(prev => [
      ...prev,
      { ...newGoal, id: `g${Date.now()}`, color: 'bg-purple-500' }
    ])
  }

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      <CreateGoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Savings Goals</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Track your financial milestones and auto-allocations</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-emerald-500/20 self-start md:self-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Goal
        </Button>
      </div>

      {/* Master Summary Hero */}
      <div className={cn(
        "rounded-[2.5rem] p-8 md:p-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white relative overflow-hidden group shadow-sm dark:shadow-2xl dark:shadow-slate-900/20"
      )}>
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-emerald-500/10 rounded-full blur-[120px] group-hover:bg-emerald-500/20 transition-colors" />
        <div className="absolute right-16 bottom-0 opacity-5">
          <Target className="h-64 w-64" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10">
          {/* Left: Main Progress */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight uppercase">Overall Savings Progress</h2>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Across {goals.length} Active Goals</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <p className="text-5xl font-black tracking-tighter tabular-nums text-emerald-400">
                  {formatRupiah(totalSaved)}
                  <span className="text-2xl text-slate-500 ml-2">/ {formatRupiah(totalTarget)}</span>
                </p>
                <span className="text-2xl font-black text-slate-600 dark:text-slate-300">{overallProgress.toFixed(0)}%</span>
              </div>
              <div className="relative h-5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-300 dark:border-slate-700/50">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-1000 ease-out shadow-lg shadow-emerald-500/20 relative"
                  style={{ width: `${overallProgress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_3s_infinite]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-1 gap-4">
            <div className="p-5 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="h-4 w-4 text-amber-400" />
                <p className="text-[9px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest">Monthly Auto-Alloc</p>
              </div>
              <p className="text-2xl font-black tabular-nums text-slate-900 dark:text-white">{formatRupiah(totalMonthlyAllocation)}</p>
            </div>
            <div className="p-5 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-4 w-4 text-blue-400" />
                <p className="text-[9px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest">Nearest Completion</p>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white">Dana Darurat</p>
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">in ~4 months</p>
            </div>
            <div className="p-5 rounded-3xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <p className="text-[9px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest">Goals Completed</p>
              </div>
              <p className="text-3xl font-black text-emerald-400">0 <span className="text-lg text-slate-500 dark:text-slate-500">/ {goals.length}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Auto-Allocate Info Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 rounded-3xl bg-blue-500/5 border border-blue-500/15">
        <div className="h-12 w-12 rounded-2xl bg-blue-500 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-500/20">
          <Zap className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight mb-1 uppercase">Auto-Allocation Active</p>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
            Every time you pay your monthly bill, <span className="font-black text-blue-500">{formatRupiah(totalMonthlyAllocation)}</span> is automatically distributed across your goals proportionally. Next allocation triggers on <span className="font-black text-slate-900 dark:text-slate-100">15 March 2026</span>.
          </p>
        </div>
        <Button variant="outline" className="h-10 rounded-xl border-blue-200 dark:border-blue-800 text-[9px] font-black uppercase tracking-widest text-blue-500 hover:bg-blue-500/10 whitespace-nowrap">
          Edit Rules
        </Button>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {goals.map(goal => (
          <GoalCard key={goal.id} {...goal} />
        ))}

        {/* Add New Goal Card */}
        <button
          onClick={() => setIsModalOpen(true)}
          className={cn(
            "rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-700 min-h-[360px]",
            "flex flex-col items-center justify-center gap-4 group",
            "hover:border-emerald-500/50 hover:bg-emerald-500/[0.02] transition-all duration-300"
          )}
        >
          <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-all">
            <Plus className="h-8 w-8" />
          </div>
          <div className="text-center">
            <p className="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest group-hover:text-emerald-500 transition-colors">Create New Goal</p>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Set a financial milestone</p>
          </div>
        </button>
      </div>

      {/* Timeline Section */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Achievement Timeline</h2>
          <div className="h-px flex-1 mx-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
        </div>

        <div className={cn(
          "rounded-[2.5rem] p-8 backdrop-blur-md border",
          "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/50"
        )}>
          <div className="relative flex flex-col gap-0">
            {goals.map((goal, idx) => {
              const monthsToGoal = goal.monthlyAllocation > 0
                ? Math.ceil((goal.targetAmount - goal.currentSaved) / goal.monthlyAllocation)
                : 0
              const targetDate = new Date(Date.now() + monthsToGoal * 30 * 24 * 60 * 60 * 1000)
              const Icon = goal.icon

              return (
                <div key={goal.id} className="flex items-start gap-6 pb-10 last:pb-0 relative group">
                  {idx < goals.length - 1 && (
                    <div className="absolute left-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-slate-300 dark:from-slate-700 to-transparent" />
                  )}
                  <div className={cn(
                    "h-10 w-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-white shadow-lg transition-transform group-hover:scale-110",
                    goal.color
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">{goal.name}</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          {formatRupiah(goal.currentSaved)} saved of {formatRupiah(goal.targetAmount)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-lg">
                          {targetDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 h-1.5 w-full bg-slate-300 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", goal.color)}
                        style={{ width: `${Math.min(100, (goal.currentSaved / goal.targetAmount) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
