'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah } from '@/lib/utils'
import { Calculator, Info, TrendingUp, DollarSign, Calendar, Percent } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface InstallmentCalculatorModalProps {
  isOpen: boolean
  onClose: () => void
}

export function InstallmentCalculatorModal({ isOpen, onClose }: InstallmentCalculatorModalProps) {
  const [principal, setPrincipal] = useState(10000000)
  const [tenor, setTenor] = useState('12')
  const [interestRate, setInterestRate] = useState(1.5)
  const [interestType, setInterestType] = useState<'flat' | 'effective'>('flat')
  const [adminFee, setAdminFee] = useState(50000)

  const [result, setResult] = useState({
    monthly: 0,
    totalInterest: 0,
    totalAdmin: 50000,
    totalPayment: 0,
    breakdown: [] as any[]
  })

  useEffect(() => {
    const t = parseInt(tenor)
    let monthly = 0
    let totalInterest = 0
    let breakdown = []

    if (interestType === 'flat') {
      const monthlyInterest = principal * (interestRate / 100)
      totalInterest = monthlyInterest * t
      const monthlyPrincipal = principal / t
      monthly = monthlyPrincipal + monthlyInterest + (adminFee / t)
      
      for (let i = 1; i <= t; i++) {
        breakdown.push({
          month: i,
          principal: monthlyPrincipal,
          interest: monthlyInterest,
          total: monthlyPrincipal + monthlyInterest
        })
      }
    } else {
      // Effective Interest calculation (Annuity)
      const monthlyRate = (interestRate * 12) / 100 / 12
      monthly = (principal * monthlyRate * Math.pow(1 + monthlyRate, t)) / (Math.pow(1 + monthlyRate, t) - 1)
      
      let remainingPrincipal = principal
      for (let i = 1; i <= t; i++) {
        const interest = remainingPrincipal * monthlyRate
        const principalPart = monthly - interest
        totalInterest += interest
        breakdown.push({
          month: i,
          principal: principalPart,
          interest: interest,
          total: monthly
        })
        remainingPrincipal -= principalPart
      }
      monthly += (adminFee / t)
    }

    setResult({
      monthly,
      totalInterest,
      totalAdmin: adminFee,
      totalPayment: principal + totalInterest + adminFee,
      breakdown
    })
  }, [principal, tenor, interestRate, interestType, adminFee])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
          {/* Left Side: Inputs */}
          <div className="lg:col-span-2 p-8 border-r border-slate-100 dark:border-slate-800/50 space-y-8">
            <DialogHeader>
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                <Calculator className="h-6 w-6" />
              </div>
              <DialogTitle className="text-2xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Calculator</DialogTitle>
              <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Simulate your payment scheme</DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Principal Amount (Rp)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="number" 
                    value={principal} 
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    className="pl-10 h-12 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tenor</Label>
                  <Select value={tenor} onValueChange={setTenor}>
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-slate-200 dark:border-slate-800">
                      <SelectItem value="3">3 Months</SelectItem>
                      <SelectItem value="6">6 Months</SelectItem>
                      <SelectItem value="12">12 Months</SelectItem>
                      <SelectItem value="24">24 Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Interest (%)</Label>
                  <div className="relative">
                    <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input 
                      type="number" 
                      step="0.1"
                      value={interestRate} 
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="pl-10 h-12 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Interest Type</Label>
                <RadioGroup 
                  value={interestType} 
                  onValueChange={(v: any) => setInterestType(v)}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="relative">
                    <RadioGroupItem value="flat" id="flat" className="peer sr-only" />
                    <Label
                      htmlFor="flat"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-transparent p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 peer-data-[state=checked]:border-emerald-500 peer-data-[state=checked]:bg-emerald-500/5 cursor-pointer transition-all"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">Flat</span>
                    </Label>
                  </div>
                  <div className="relative">
                    <RadioGroupItem value="effective" id="effective" className="peer sr-only" />
                    <Label
                      htmlFor="effective"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-transparent p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 peer-data-[state=checked]:border-emerald-500 peer-data-[state=checked]:bg-emerald-500/5 cursor-pointer transition-all"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">Effective</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Admin Fee (Rp)</Label>
                <Input 
                  type="number" 
                  value={adminFee} 
                  onChange={(e) => setAdminFee(Number(e.target.value))}
                  className="h-12 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold"
                />
              </div>

              <Button className="w-full h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/20 mt-4">
                Apply This Scheme
              </Button>
            </div>
          </div>

          {/* Right Side: Results & Table */}
          <div className="lg:col-span-3 bg-slate-50 dark:bg-slate-950 p-8 flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Monthly Installment</p>
                <p className="text-4xl font-black text-emerald-500 tabular-nums tracking-tighter">{formatRupiah(result.monthly)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Interest</p>
                <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(result.totalInterest)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Payment</p>
                <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(result.totalPayment)}</p>
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col gap-4">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="h-3 w-3" /> Monthly Breakdown
              </h4>
              <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 custom-scrollbar">
                <Table>
                  <TableHeader className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
                    <TableRow className="border-none hover:bg-transparent">
                      <TableHead className="h-10 text-[9px] font-black uppercase tracking-widest text-slate-500">Mo</TableHead>
                      <TableHead className="h-10 text-[9px] font-black uppercase tracking-widest text-slate-500">Principal</TableHead>
                      <TableHead className="h-10 text-[9px] font-black uppercase tracking-widest text-slate-500">Interest</TableHead>
                      <TableHead className="h-10 text-[9px] font-black uppercase tracking-widest text-slate-500 text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.breakdown.map((row) => (
                      <TableRow key={row.month} className="border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                        <TableCell className="text-xs font-black text-slate-400">{row.month}</TableCell>
                        <TableCell className="text-xs font-bold text-slate-600 dark:text-slate-400 tabular-nums">{formatRupiah(row.principal)}</TableCell>
                        <TableCell className="text-xs font-bold text-slate-600 dark:text-slate-400 tabular-nums">{formatRupiah(row.interest)}</TableCell>
                        <TableCell className="text-xs font-black text-slate-900 dark:text-slate-100 text-right tabular-nums">{formatRupiah(row.total)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
              <Info className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
                Calculations are estimates. Admin fees are distributed evenly across installments. Effective interest uses annuity method.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
