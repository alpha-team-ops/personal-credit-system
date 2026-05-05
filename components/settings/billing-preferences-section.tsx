'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Calendar, Clock, Zap, CreditCard, AlertTriangle, ShieldOff } from 'lucide-react'
import { useToast } from '@/lib/toast-context'

export function BillingPreferencesSection() {
  const { addToast } = useToast()
  const [cutoffDate, setCutoffDate] = useState(25)
  const [dueDays, setDueDays] = useState(10)
  const [autoPay, setAutoPay] = useState(true)
  const [autoPayFull, setAutoPayFull] = useState(true)
  const [penaltyPerDay, setPenaltyPerDay] = useState(50000)
  const [freezeOnOverdue, setFreezeOnOverdue] = useState(true)
  const [freezeAfterDays, setFreezeAfterDays] = useState(7)

  const dueDate = cutoffDate + dueDays > 31 ? (cutoffDate + dueDays) - 31 : cutoffDate + dueDays

  return (
    <div className="space-y-10">
      {/* Billing Cycle */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Billing Cycle</h4>
        </div>
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cut-off Date (Day of Month)</Label>
              <Slider value={[cutoffDate]} min={1} max={28} step={1} onValueChange={v => setCutoffDate(v[0])} />
              <div className="flex items-center justify-between">
                <p className="text-2xl font-black text-slate-900 dark:text-slate-100">Every {cutoffDate}{cutoffDate === 1 ? 'st' : cutoffDate === 2 ? 'nd' : cutoffDate === 3 ? 'rd' : 'th'}</p>
              </div>
            </div>
            <div className="space-y-4">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Payment Due (Days After Cut-off)</Label>
              <Slider value={[dueDays]} min={3} max={20} step={1} onValueChange={v => setDueDays(v[0])} />
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">+{dueDays} Days <span className="text-sm text-slate-500">(Due: {dueDate}{dueDate === 1 ? 'st' : dueDate === 2 ? 'nd' : dueDate === 3 ? 'rd' : 'th'})</span></p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-center gap-3">
            <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">
              Transactions on <span className="font-black text-slate-900 dark:text-slate-100">the {cutoffDate}{cutoffDate === 1 ? 'st' : 'th'}</span> are billed. Payment due on <span className="font-black text-slate-900 dark:text-slate-100">the {dueDate}{dueDate === 1 ? 'st' : 'th'}</span> of the following month.
            </p>
          </div>
        </div>
      </div>

      {/* Auto-Pay */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Zap className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Auto-Pay Settings</h4>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Enable Auto-Pay</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Automatically pay on due date</p>
            </div>
            <Switch checked={autoPay} onCheckedChange={setAutoPay} />
          </div>
          {autoPay && (
            <div className="flex items-center justify-between p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 animate-in fade-in duration-300">
              <div>
                <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-tight">Pay Full Amount</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Off = Pay Minimum only</p>
              </div>
              <Switch checked={autoPayFull} onCheckedChange={setAutoPayFull} />
            </div>
          )}
        </div>
      </div>

      {/* Penalty Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Penalty Settings</h4>
        </div>
        <div className="p-6 rounded-3xl bg-red-500/[0.03] border border-red-500/10 space-y-6">
          <div className="space-y-3">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Late Fee Per Day</Label>
            <div className="flex gap-4 items-center">
              <Input
                type="number"
                value={penaltyPerDay}
                onChange={e => setPenaltyPerDay(Number(e.target.value))}
                className="flex-1 h-12 rounded-2xl bg-white dark:bg-slate-900 border-transparent font-black"
              />
              <p className="text-sm font-bold text-slate-500 whitespace-nowrap">{formatRupiah(penaltyPerDay)} / day</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Freeze Limit on Overdue</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Blocks new transactions when overdue</p>
            </div>
            <Switch checked={freezeOnOverdue} onCheckedChange={setFreezeOnOverdue} />
          </div>

          {freezeOnOverdue && (
            <div className="space-y-3 animate-in fade-in duration-300">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Freeze After (Days Overdue)</Label>
              <Slider value={[freezeAfterDays]} min={1} max={30} step={1} onValueChange={v => setFreezeAfterDays(v[0])} />
              <p className="text-sm font-black text-slate-900 dark:text-slate-100">Freeze after <span className="text-red-500">{freezeAfterDays} days</span> overdue</p>
            </div>
          )}
        </div>
      </div>

      <Button
        onClick={() => addToast({ type: 'success', title: 'Billing preferences saved', duration: 3000 })}
        className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20"
      >
        Save Billing Preferences
      </Button>
    </div>
  )
}
