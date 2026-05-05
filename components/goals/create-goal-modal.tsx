'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Shield,
  Plane,
  Bike,
  Home,
  Landmark,
  Smartphone,
  GraduationCap,
  Target,
  Calendar,
  Plus,
  Sparkles
} from 'lucide-react'

const GOAL_ICONS = [
  { label: 'Emergency', icon: Shield },
  { label: 'Travel', icon: Plane },
  { label: 'Vehicle', icon: Bike },
  { label: 'House', icon: Home },
  { label: 'Investment', icon: Landmark },
  { label: 'Gadget', icon: Smartphone },
  { label: 'Education', icon: GraduationCap },
  { label: 'Custom', icon: Target },
]

interface CreateGoalModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (goal: any) => void
}

export function CreateGoalModal({ isOpen, onClose, onSave }: CreateGoalModalProps) {
  const [name, setName] = useState('')
  const [targetAmount, setTargetAmount] = useState('')
  const [currentSaved, setCurrentSaved] = useState('')
  const [monthlyAllocation, setMonthlyAllocation] = useState('')
  const [selectedIcon, setSelectedIcon] = useState(0)
  const [deadline, setDeadline] = useState('')

  const handleSave = () => {
    onSave({
      name,
      targetAmount: Number(targetAmount),
      currentSaved: Number(currentSaved),
      monthlyAllocation: Number(monthlyAllocation),
      icon: GOAL_ICONS[selectedIcon].icon,
      deadline: deadline ? new Date(deadline) : null
    })
    onClose()
  }

  const estimatedMonths = monthlyAllocation && targetAmount && currentSaved
    ? Math.ceil((Number(targetAmount) - Number(currentSaved)) / Number(monthlyAllocation))
    : null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl rounded-[2.5rem] border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-8">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
            <Target className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">New Savings Goal</DialogTitle>
          <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Define your financial milestone</DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          {/* Icon Picker */}
          <div className="space-y-3">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Goal Type</Label>
            <div className="grid grid-cols-4 gap-3">
              {GOAL_ICONS.map((item, idx) => {
                const Icon = item.icon
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedIcon(idx)}
                    className={cn(
                      "h-16 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all",
                      selectedIcon === idx
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-500"
                        : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200 dark:hover:border-slate-700"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-[7px] font-black uppercase tracking-widest">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Goal Name */}
          <div className="space-y-3">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Goal Name</Label>
            <Input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Dana Darurat"
              className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black"
            />
          </div>

          {/* Amounts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Target Amount</Label>
              <Input
                type="number"
                value={targetAmount}
                onChange={e => setTargetAmount(e.target.value)}
                placeholder="Rp 10.000.000"
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black"
              />
            </div>
            <div className="space-y-3">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Already Saved</Label>
              <Input
                type="number"
                value={currentSaved}
                onChange={e => setCurrentSaved(e.target.value)}
                placeholder="Rp 0"
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black"
              />
            </div>
          </div>

          {/* Monthly Allocation */}
          <div className="space-y-3">
            <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Monthly Auto-Allocation</Label>
            <Input
              type="number"
              value={monthlyAllocation}
              onChange={e => setMonthlyAllocation(e.target.value)}
              placeholder="Rp 500.000 / month"
              className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black"
            />
          </div>

          {/* Timeline Preview */}
          {estimatedMonths && (
            <div className="p-5 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-4 animate-in fade-in duration-300">
              <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white flex-shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-tight">
                  Goal Reachable in
                </p>
                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight">
                  {estimatedMonths} Months
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex gap-4">
          <Button variant="outline" onClick={onClose} className="flex-1 h-14 rounded-2xl font-black text-xs uppercase tracking-widest">Cancel</Button>
          <Button
            onClick={handleSave}
            disabled={!name || !targetAmount}
            className="flex-[2] h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/20"
          >
            Create Goal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
