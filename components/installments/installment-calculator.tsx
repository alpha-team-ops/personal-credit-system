'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah } from '@/lib/utils'
import { Calculator, Info, TrendingUp, DollarSign, Calendar } from 'lucide-react'

export function InstallmentCalculator() {
  const [principal, setPrincipal] = useState(10000000)
  const [tenor, setTenor] = useState(12)
  const [interestRate, setInterestRate] = useState(1.5) // Monthly flat
  const [adminFee, setAdminFee] = useState(50000)

  const [result, setResult] = useState({
    monthly: 0,
    totalInterest: 0,
    totalPayment: 0
  })

  useEffect(() => {
    const interest = principal * (interestRate / 100) * tenor
    const total = principal + interest + adminFee
    const monthly = total / tenor

    setResult({
      monthly,
      totalInterest: interest,
      totalPayment: total
    })
  }, [principal, tenor, interestRate, adminFee])

  return (
    <div className={cn(
      "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex items-center gap-4 mb-8">
        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Installment Calculator</h3>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Simulate your future payments</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Inputs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <DollarSign className="h-3 w-3" /> Principal Amount (Rp)
            </label>
            <Input 
              type="number" 
              value={principal} 
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="h-12 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="h-3 w-3" /> Tenor (Months)
              </label>
              <Input 
                type="number" 
                value={tenor} 
                onChange={(e) => setTenor(Number(e.target.value))}
                className="h-12 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="h-3 w-3" /> Interest (%)
              </label>
              <Input 
                type="number" 
                value={interestRate} 
                onChange={(e) => setInterestRate(Number(e.target.value))}
                step="0.1"
                className="h-12 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent font-bold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
               Admin Fee (Rp)
            </label>
            <Input 
              type="number" 
              value={adminFee} 
              onChange={(e) => setAdminFee(Number(e.target.value))}
              className="h-12 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border-transparent font-bold"
            />
          </div>
        </div>

        {/* Results */}
        <div className="rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/5 light:bg-emerald-50 border border-emerald-500/20 p-8 flex flex-col justify-center gap-8">
          <div>
            <p className="text-[10px] font-black text-emerald-500 dark:text-emerald-400 uppercase tracking-[0.2em] mb-2">Estimated Monthly Payment</p>
            <p className="text-4xl md:text-5xl font-black text-emerald-500 tabular-nums tracking-tighter">{formatRupiah(result.monthly)}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-emerald-500/20 pt-8">
            <div className="space-y-1">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Total Interest</p>
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(result.totalInterest)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Total Payment</p>
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(result.totalPayment)}</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/50 dark:bg-slate-900/50 flex items-start gap-3">
            <Info className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <p className="text-[9px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
              Calculations are estimates based on flat interest rates. Actual amounts may vary based on bank-specific policies.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
