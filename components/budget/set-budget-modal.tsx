'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah } from '@/lib/utils'
import { 
  Plus, 
  Trash2, 
  CreditCard, 
  Wallet, 
  Settings2,
  TrendingUp,
  Sparkles
} from 'lucide-react'

interface CategoryLimit {
  id: string
  name: string
  limit: number
}

interface SetBudgetModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (total: number, categories: CategoryLimit[]) => void
}

export function SetBudgetModal({ isOpen, onClose, onSave }: SetBudgetModalProps) {
  const [totalBudget, setTotalBudget] = useState(8000000)
  const [syncWithCredit, setSyncWithCredit] = useState(false)
  const [categories, setCategories] = useState<CategoryLimit[]>([
    { id: '1', name: 'Makanan', limit: 2000000 },
    { id: '2', name: 'Transport', limit: 500000 },
    { id: '3', name: 'Hiburan', limit: 1000000 },
  ])

  const totalCategorized = categories.reduce((sum, cat) => sum + cat.limit, 0)
  const unallocated = totalBudget - totalCategorized

  const updateCategoryLimit = (id: string, newLimit: number) => {
    setCategories(categories.map(cat => cat.id === id ? { ...cat, limit: newLimit } : cat))
  }

  const addCategory = () => {
    setCategories([...categories, { id: Date.now().toString(), name: 'New Category', limit: 0 }])
  }

  const removeCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl rounded-[2.5rem] border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 overflow-hidden flex flex-col max-h-[90vh]">
        <DialogHeader className="mb-8">
          <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
            <Settings2 className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Configure Budget</DialogTitle>
          <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Set your monthly limits and distribution</DialogDescription>
        </DialogHeader>

        <div className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
          {/* Main Budget Input */}
          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Monthly Budget</Label>
              <div className="flex items-center gap-2">
                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sync with Credit Limit</span>
                 <Switch checked={syncWithCredit} onCheckedChange={setSyncWithCredit} />
              </div>
            </div>
            <div className="relative">
              <Input 
                type="number" 
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                disabled={syncWithCredit}
                className="h-14 pl-6 rounded-2xl bg-white dark:bg-slate-900 border-transparent font-black text-2xl focus:ring-blue-500/20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                 <Wallet className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Category Distribution</h4>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={addCategory}
                className="text-[10px] font-black text-blue-500 uppercase tracking-widest h-8"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Category
              </Button>
            </div>
            
            <div className="space-y-3">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center gap-3 animate-in fade-in slide-in-from-right-2 duration-300">
                  <Input 
                    value={cat.name}
                    onChange={(e) => setCategories(categories.map(c => c.id === cat.id ? { ...c, name: e.target.value } : c))}
                    className="flex-1 h-12 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold text-xs"
                  />
                  <div className="w-1/3 relative">
                    <Input 
                      type="number"
                      value={cat.limit}
                      onChange={(e) => updateCategoryLimit(cat.id, Number(e.target.value))}
                      className="h-12 pl-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black text-xs text-right pr-4"
                    />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeCategory(cat.id)}
                    className="h-12 w-12 rounded-xl text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Allocation Info */}
          <div className={cn(
            "p-6 rounded-3xl border transition-all duration-300",
            unallocated < 0 ? "bg-red-500/5 border-red-500/20" : "bg-emerald-500/5 border-emerald-500/20"
          )}>
             <div className="flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Unallocated Funds</p>
                   <p className={cn(
                     "text-xl font-black tabular-nums",
                     unallocated < 0 ? "text-red-500" : "text-emerald-500"
                   )}>{formatRupiah(unallocated)}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Categorized Total</p>
                   <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(totalCategorized)}</p>
                </div>
             </div>
             {unallocated < 0 && (
                <p className="text-[9px] font-bold text-red-500 uppercase tracking-tight mt-4 flex items-center gap-2">
                   <AlertTriangle className="h-3 w-3" />
                   Category limits exceed your total monthly budget.
                </p>
             )}
          </div>
        </div>

        <div className="pt-8 flex items-center gap-4">
           <Button variant="outline" onClick={onClose} className="flex-1 h-14 rounded-2xl border-slate-200 dark:border-slate-800 font-black text-xs uppercase tracking-widest">
              Discard Changes
           </Button>
           <Button 
            disabled={unallocated < 0}
            onClick={() => onSave(totalBudget, categories)}
            className="flex-[2] h-14 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20 disabled:opacity-50"
           >
              Save Configuration
           </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
