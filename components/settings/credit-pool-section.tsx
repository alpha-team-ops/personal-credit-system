'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Landmark, Wallet, Zap, TrendingUp, PlusCircle, CheckCircle2 } from 'lucide-react'
import { useToast } from '@/lib/toast-context'

const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'BCA Main Account', balance: 15000000, icon: Landmark },
  { id: 'acc-2', name: 'GoPay Wallet', balance: 2500000, icon: Wallet },
  { id: 'acc-3', name: 'Bank Jago', balance: 8000000, icon: Landmark },
]

export function CreditPoolSection() {
  const { addToast } = useToast()
  const [poolAmount, setPoolAmount] = useState(5000000)
  const [topUpAccount, setTopUpAccount] = useState('acc-1')
  const [autoTopUp, setAutoTopUp] = useState(false)
  const [topUpThreshold, setTopUpThreshold] = useState(1000000)
  const [topUpAmount, setTopUpAmount] = useState(2000000)
  const currentPool = 3200000

  return (
    <div className="space-y-10">
      {/* Pool Status */}
      <div className="rounded-[2rem] p-8 bg-slate-900 border border-slate-800 text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-[60px]" />
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Current Credit Pool</p>
        <p className="text-5xl font-black tabular-nums tracking-tighter text-emerald-400">{formatRupiah(currentPool)}</p>
        <div className="mt-6 h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
            style={{ width: `${(currentPool / poolAmount) * 100}%` }}
          />
        </div>
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-3">
          {((currentPool / poolAmount) * 100).toFixed(0)}% of target {formatRupiah(poolAmount)}
        </p>
      </div>

      {/* Target Pool */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-5 w-5 text-emerald-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Target Pool Size</h4>
        </div>
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
          <Slider value={[poolAmount]} min={1000000} max={50000000} step={500000} onValueChange={v => setPoolAmount(v[0])} />
          <div className="flex items-center justify-between">
            <p className="text-2xl font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(poolAmount)}</p>
            <Input type="number" value={poolAmount} onChange={e => setPoolAmount(Number(e.target.value))}
              className="w-40 h-10 rounded-xl bg-white dark:bg-slate-900 border-transparent font-black text-right text-sm" />
          </div>
        </div>
      </div>

      {/* Top-Up Source */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <PlusCircle className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Top-Up Source Account</h4>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {MOCK_ACCOUNTS.map(acc => {
            const Icon = acc.icon
            const isSelected = topUpAccount === acc.id
            return (
              <div key={acc.id} onClick={() => setTopUpAccount(acc.id)}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all",
                  isSelected ? "border-blue-500 bg-blue-500/10" : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                )}
              >
                <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center", isSelected ? "bg-blue-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500")}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className={cn("text-sm font-black", isSelected ? "text-blue-500" : "text-slate-900 dark:text-slate-100")}>{acc.name}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{formatRupiah(acc.balance)} available</p>
                </div>
                {isSelected && <CheckCircle2 className="h-5 w-5 text-blue-500" />}
              </div>
            )
          })}
        </div>
      </div>

      {/* Auto Top-Up */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="h-5 w-5 text-amber-500" />
            <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Auto Top-Up</h4>
          </div>
          <Switch checked={autoTopUp} onCheckedChange={setAutoTopUp} />
        </div>
        {autoTopUp && (
          <div className="grid grid-cols-2 gap-6 p-6 rounded-3xl bg-amber-500/5 border border-amber-500/15 animate-in fade-in duration-300">
            <div className="space-y-2">
              <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Top-Up When Below</Label>
              <Input type="number" value={topUpThreshold} onChange={e => setTopUpThreshold(Number(e.target.value))}
                className="h-12 rounded-2xl bg-white dark:bg-slate-900 border-transparent font-black" />
              <p className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">{formatRupiah(topUpThreshold)}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Top-Up Amount</Label>
              <Input type="number" value={topUpAmount} onChange={e => setTopUpAmount(Number(e.target.value))}
                className="h-12 rounded-2xl bg-white dark:bg-slate-900 border-transparent font-black" />
              <p className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">{formatRupiah(topUpAmount)}</p>
            </div>
          </div>
        )}
      </div>

      <Button
        onClick={() => addToast({ type: 'success', title: 'Credit Pool settings saved', duration: 3000 })}
        className="h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-emerald-500/20"
      >
        Save Credit Pool Settings
      </Button>
    </div>
  )
}
