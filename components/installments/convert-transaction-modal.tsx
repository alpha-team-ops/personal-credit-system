'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import { ArrowRightLeft, CheckCircle2, ShoppingBag, Coffee, Laptop, Smartphone, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

const MOCK_ELIGIBLE_TRANSACTIONS = [
  { id: 'tx-1', date: new Date('2026-05-01'), description: 'Tokopedia - Electronic Store', amount: 4500000, icon: Laptop, category: 'Electronics' },
  { id: 'tx-2', date: new Date('2026-05-02'), description: 'IKEA - Home Office Desk', amount: 2500000, icon: ShoppingBag, category: 'Furniture' },
  { id: 'tx-3', date: new Date('2026-05-03'), description: 'Apple Store - Accessories', amount: 1200000, icon: Smartphone, category: 'Electronics' },
  { id: 'tx-4', date: new Date('2026-05-04'), description: 'Starbucks Coffee', amount: 55000, icon: Coffee, category: 'Dining' },
]

interface ConvertTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onConvert: (principal: number) => void
}

export function ConvertTransactionModal({ isOpen, onClose, onConvert }: ConvertTransactionModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTransactions = MOCK_ELIGIBLE_TRANSACTIONS.filter(tx => 
    tx.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedTx = MOCK_ELIGIBLE_TRANSACTIONS.find(tx => tx.id === selectedId)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl rounded-[2.5rem] border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <DialogHeader className="mb-8">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
            <ArrowRightLeft className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Convert to Installment</DialogTitle>
          <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Select an eligible transaction to convert into a payment plan</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search eligible transactions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 pl-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-bold focus:ring-emerald-500/20"
            />
          </div>

          <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar space-y-3">
            {filteredTransactions.map((tx) => {
              const Icon = tx.icon
              const isSelected = selectedId === tx.id
              
              return (
                <div 
                  key={tx.id}
                  onClick={() => setSelectedId(tx.id)}
                  className={cn(
                    "p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 group",
                    isSelected 
                      ? "bg-emerald-500/10 border-emerald-500/30 ring-1 ring-emerald-500/20 shadow-lg shadow-emerald-500/5" 
                      : "bg-slate-50 dark:bg-slate-800/30 border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                  )}
                >
                  <div className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
                    isSelected ? "bg-emerald-500 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-500 group-hover:text-emerald-500"
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "text-sm font-black tracking-tight transition-colors",
                      isSelected ? "text-emerald-500" : "text-slate-900 dark:text-slate-100"
                    )}>{tx.description}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{formatDate(tx.date)} • {tx.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(tx.amount)}</p>
                    {isSelected && <CheckCircle2 className="h-4 w-4 text-emerald-500 ml-auto mt-1" />}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-4 flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1 h-12 rounded-2xl border-slate-200 dark:border-slate-800 font-black text-[10px] uppercase tracking-widest"
            >
              Cancel
            </Button>
            <Button 
              disabled={!selectedId}
              onClick={() => selectedTx && onConvert(selectedTx.amount)}
              className="flex-[2] h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-500/20 disabled:opacity-50"
            >
              Continue to Scheme
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
