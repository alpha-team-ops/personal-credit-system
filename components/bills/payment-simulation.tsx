'use client'

import { useState, useEffect } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { TrendingDown, Info, ArrowRight, Zap } from 'lucide-react'

interface PaymentSimulationProps {
  totalBill: number
  interestRate: number // Monthly interest rate e.g. 2.25
}

export function PaymentSimulation({ totalBill, interestRate }: PaymentSimulationProps) {
  const [paymentAmount, setPaymentAmount] = useState(totalBill)
  const [result, setResult] = useState({
    remaining: 0,
    estimatedInterest: 0,
    nextBillMin: 0
  })

  useEffect(() => {
    const remaining = Math.max(0, totalBill - paymentAmount)
    const estimatedInterest = remaining * (interestRate / 100)
    
    setResult({
      remaining,
      estimatedInterest,
      nextBillMin: remaining > 0 ? (remaining * 0.1) + estimatedInterest : 0
    })
  }, [paymentAmount, totalBill, interestRate])

  return (
    <div className={cn(
      "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900",
      "border-slate-200 dark:border-slate-800"
    )}>
      <div className="flex items-center gap-4 mb-8">
        <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
          <Zap className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Payment Simulation</h3>
          <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">See how partial payments affect your next bill</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Payment Amount</span>
              <span className="text-sm font-black text-emerald-500">{formatRupiah(paymentAmount)}</span>
            </div>
            <Slider 
              value={[paymentAmount]} 
              max={totalBill} 
              step={10000}
              onValueChange={(val) => setPaymentAmount(val[0])}
              className="py-4"
            />
            <div className="relative">
              <Input 
                type="number" 
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(Number(e.target.value))}
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black px-6"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              onClick={() => setPaymentAmount(totalBill * 0.1)}
              className="h-12 rounded-xl border-slate-200 dark:border-slate-800 font-black text-[9px] uppercase tracking-widest"
            >
              Minimum (10%)
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setPaymentAmount(totalBill)}
              className="h-12 rounded-xl border-slate-200 dark:border-slate-800 font-black text-[9px] uppercase tracking-widest"
            >
              Full Payment
            </Button>
          </div>
        </div>

        <div className="space-y-6 bg-slate-50 dark:bg-slate-900/30 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800/50">
          <div className="space-y-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Remaining Balance</p>
              <p className="text-sm font-black text-red-500">{formatRupiah(result.remaining)}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Estimated Interest (Next Month)</p>
              <p className="text-sm font-black text-amber-500">+{formatRupiah(result.estimatedInterest)}</p>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Estimated Next Minimum Bill</p>
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tighter">{formatRupiah(result.nextBillMin)}</p>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 shadow-sm">
            <TrendingDown className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
              Paying in full saves you <span className="text-emerald-500 font-black">{formatRupiah(result.estimatedInterest)}</span> in interest fees next month.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
