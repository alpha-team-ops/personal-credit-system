'use client'

import { useState } from 'react'
import { InstallmentCard } from '@/components/installments/installment-card'
import { PaymentSchedule } from '@/components/installments/payment-schedule'
import { InstallmentHistory } from '@/components/installments/installment-history'
import { InstallmentCalculatorModal } from '@/components/installments/installment-calculator-modal'
import { ConvertTransactionModal } from '@/components/installments/convert-transaction-modal'
import { cn, formatRupiah } from '@/lib/utils'
import { 
  Plus, 
  CreditCard, 
  TrendingUp, 
  Clock, 
  Activity,
  ArrowRightLeft,
  AlertCircle,
  CalendarClock,
  Layers,
  Calculator,
  History,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const MOCK_INSTALLMENTS = [
  {
    id: 'INST-001',
    name: 'MacBook Pro 14" M3',
    currentMonth: 3,
    totalMonths: 12,
    nextPaymentDate: new Date('2026-05-15'),
    nextPaymentAmount: 2050000,
    originalPrice: 24000000,
    remainingBalance: 18500000,
    interestRate: 1.5,
    interestType: 'Flat' as const,
    adminFee: 50000,
    status: 'ON_TRACK' as const
  },
  {
    id: 'INST-002',
    name: 'Kursi Ergonomis Ergo-X',
    currentMonth: 1,
    totalMonths: 6,
    nextPaymentDate: new Date('2026-05-20'),
    nextPaymentAmount: 1250000,
    originalPrice: 7000000,
    remainingBalance: 6100000,
    interestRate: 1.2,
    interestType: 'Flat' as const,
    adminFee: 25000,
    status: 'ON_TRACK' as const
  }
]

const MOCK_SCHEDULE = [
  { month: 1, dueDate: new Date('2026-03-15'), amount: 2050000, status: 'PAID' as const },
  { month: 2, dueDate: new Date('2026-04-15'), amount: 2050000, status: 'PAID' as const },
  { month: 3, dueDate: new Date('2026-05-15'), amount: 2050000, status: 'PAID' as const },
  { month: 4, dueDate: new Date('2026-06-15'), amount: 2050000, status: 'CURRENT' as const },
  { month: 5, dueDate: new Date('2026-07-15'), amount: 2050000, status: 'UPCOMING' as const },
  { month: 6, dueDate: new Date('2026-08-15'), amount: 2050000, status: 'UPCOMING' as const },
]

const MOCK_HISTORY = [
  {
    id: 'HIST-001',
    name: 'iPhone 15 Pro Max',
    totalMonths: 12,
    totalAmount: 22000000,
    completedDate: new Date('2026-01-10'),
    type: 'COMPLETED' as const
  },
  {
    id: 'HIST-002',
    name: 'Sony WH-1000XM5',
    totalMonths: 6,
    totalAmount: 4500000,
    completedDate: new Date('2025-11-20'),
    type: 'EARLY_REPAYMENT' as const
  }
]

export default function InstallmentsPage() {
  const [selectedInstallmentId, setSelectedInstallmentId] = useState(MOCK_INSTALLMENTS[0].id)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [isCalcOpen, setIsCalcOpen] = useState(false)
  const [isConvertOpen, setIsConvertOpen] = useState(false)
  
  const totalOutstanding = 24600000 // Rp 24.600.000
  const monthlyCommitment = 3400000 // Rp 3.400.000

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      <InstallmentCalculatorModal 
        isOpen={isCalcOpen} 
        onClose={() => setIsCalcOpen(false)} 
      />
      <ConvertTransactionModal 
        isOpen={isConvertOpen} 
        onClose={() => setIsConvertOpen(false)}
        onConvert={(principal) => {
          setIsConvertOpen(false)
          setIsCalcOpen(true)
        }}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Installments</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Control your credit plans & amortization</p>
        </div>
        <div className="flex items-center gap-3">
           <Button 
            variant="outline" 
            onClick={() => setHistoryOpen(!historyOpen)}
            className="h-12 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest px-6 bg-white dark:bg-slate-900/50 backdrop-blur-sm"
           >
              <History className="h-4 w-4 mr-2" />
              {historyOpen ? 'Hide History' : 'View History'}
           </Button>
           <Button 
            onClick={() => setIsConvertOpen(true)}
            className="h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-emerald-500/20"
           >
              <Plus className="h-4 w-4 mr-2" />
              New Installment
           </Button>
        </div>
      </div>

      {/* 1. SUMMARY CARDS (3 Kolom) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 - Total Outstanding */}
        <div className="rounded-[2.5rem] p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <AlertCircle className="h-12 w-12 text-red-500" />
          </div>
          <p className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.2em] mb-6">Total Outstanding</p>
          <div className="space-y-4">
            <h2 className="text-4xl font-black tabular-nums tracking-tighter text-red-500">
              {formatRupiah(totalOutstanding)}
            </h2>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <TrendingUp className="h-4 w-4" />
                <span className="text-[11px] font-black uppercase">↓ Rp 4.500.000 from last month</span>
              </div>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Across 2 active plans</p>
            </div>
          </div>
        </div>

        {/* Card 2 - Monthly Commitment */}
        <div className="rounded-[2.5rem] p-8 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <CalendarClock className="h-12 w-12 text-amber-500" />
          </div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Monthly Commitment</p>
            <span className="bg-amber-500/10 text-amber-500 text-[8px] font-black px-2 py-1 rounded-lg border border-amber-500/20 uppercase tracking-widest">Due in 10 days</span>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-black tabular-nums tracking-tighter text-amber-500 dark:text-amber-400">
              {formatRupiah(monthlyCommitment)}
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-500">
                <span>Monthly Budget Usage</span>
                <span>34%</span>
              </div>
              <Progress value={34} className="h-1.5 bg-slate-100 dark:bg-slate-800" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 pt-1">
                <Clock className="h-3 w-3" /> Next due: 15 May 2026
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 - Active Plans */}
        <div className="rounded-[2.5rem] p-8 bg-blue-500 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform">
            <Layers className="h-12 w-12 text-white" />
          </div>
          <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-6">Active Plans</p>
          <div className="space-y-6">
            <h2 className="text-6xl font-black tracking-tighter">02</h2>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-widest">Both on track</span>
              </div>
              <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-relaxed">
                1 Long-term (12m) +<br />1 Short-term (6m)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="flex flex-wrap items-center gap-4 py-2">
        <Button 
          variant="outline" 
          onClick={() => setIsCalcOpen(true)}
          className="rounded-2xl h-11 px-6 border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
        >
           <Calculator className="h-4 w-4 text-emerald-500" />
           Installment Calculator
        </Button>
        <Button 
          variant="outline" 
          onClick={() => setIsConvertOpen(true)}
          className="rounded-2xl h-11 px-6 border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
        >
           <ArrowRightLeft className="h-4 w-4 text-emerald-500" />
           Convert Transaction
        </Button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-2 space-y-12">
          {/* Active Plans Section */}
          <div className="space-y-8">
             <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Active Plans Overview</h2>
                <div className="h-px flex-1 mx-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_INSTALLMENTS.map(inst => (
                  <div 
                    key={inst.id} 
                    onClick={() => setSelectedInstallmentId(inst.id)}
                    className={cn(
                      "cursor-pointer transition-all duration-300",
                      selectedInstallmentId === inst.id ? "scale-[1.02]" : "opacity-70 hover:opacity-100"
                    )}
                  >
                    <InstallmentCard {...inst} />
                  </div>
                ))}
             </div>
          </div>

          {/* Collapsible History Section */}
          <div className="space-y-4">
            <button 
              onClick={() => setHistoryOpen(!historyOpen)}
              className="flex items-center gap-4 w-full group"
            >
              <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Completed Installments</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
              {historyOpen ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </button>
            
            {historyOpen && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                <InstallmentHistory history={MOCK_HISTORY} />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Schedule */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Payment Timeline</h2>
            <div className="h-px flex-1 ml-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
          </div>
          <PaymentSchedule 
            payments={MOCK_SCHEDULE} 
            title={MOCK_INSTALLMENTS.find(i => i.id === selectedInstallmentId)?.name || 'Installment Schedule'} 
          />
        </div>
      </div>
    </div>
  )
}
