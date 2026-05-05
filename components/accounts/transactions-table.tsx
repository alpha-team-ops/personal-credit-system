'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { cn, formatRupiah, formatDate, getStatusColor } from '@/lib/utils'
import { Search, Filter, ShoppingBag, Coffee, Banknote, Smartphone, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  state: string;
  sourceAccount?: string;
  runningBalance?: number;
  category?: 'shopping' | 'food' | 'salary' | 'transfer' | 'other';
}

interface TransactionsTableProps {
  transactions?: Transaction[];
  title?: string;
}

export function TransactionsTable({
  transactions = [],
  title = 'Recent Transactions',
}: TransactionsTableProps) {
  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'shopping': return <ShoppingBag className="h-3.5 w-3.5" />
      case 'food': return <Coffee className="h-3.5 w-3.5" />
      case 'salary': return <Banknote className="h-3.5 w-3.5" />
      case 'transfer': return <Smartphone className="h-3.5 w-3.5" />
      default: return <CreditCard className="h-3.5 w-3.5" />
    }
  }

  return (
    <div className={cn(
      "rounded-2xl p-6 backdrop-blur-md border transition-all duration-300 flex flex-col",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">{title}</h3>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <Input 
              placeholder="Search transactions..." 
              className="h-9 pl-9 text-[11px] font-medium bg-slate-100 dark:bg-slate-800/50 border-transparent focus:bg-transparent"
            />
          </div>
          <Button variant="outline" size="sm" className="h-9 px-3 rounded-lg border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <Filter className="h-3 w-3 mr-2" />
            Status
          </Button>
          <Button variant="outline" size="sm" className="h-9 px-3 rounded-lg border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] font-black uppercase tracking-widest">
            Type
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto -mx-6 px-6">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/50 hover:bg-transparent">
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Date</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Description</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10">Source</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10 text-right">Amount</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10 text-right">Running Balance</TableHead>
              <TableHead className="text-[9px] font-black text-slate-500 uppercase tracking-widest h-10 text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
              transactions.map((txn) => (
                <TableRow
                  key={txn.id}
                  className="border-slate-700/30 dark:border-slate-700/30 light:border-slate-100 hover:bg-slate-800/20 dark:hover:bg-slate-800/20 light:hover:bg-slate-50/50 transition-colors"
                >
                  <TableCell className="text-slate-600 dark:text-slate-400 whitespace-nowrap font-bold text-[10px] tabular-nums">
                    {formatDate(txn.date)}
                  </TableCell>
                  <TableCell className="text-slate-900 dark:text-slate-100 font-black text-xs tracking-tight">
                    <div className="flex items-center gap-3">
                      <div className="h-7 w-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        {getCategoryIcon(txn.category)}
                      </div>
                      <div className="max-w-[160px] truncate">{txn.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase tracking-widest border border-slate-200 dark:border-slate-700">
                      {txn.sourceAccount || 'BCA Checking'}
                    </span>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-black tabular-nums whitespace-nowrap text-xs",
                    txn.type === 'credit' ? 'text-emerald-500' : 'text-red-500'
                  )}>
                    {txn.type === 'credit' ? '+' : '-'}{formatRupiah(txn.amount)}
                  </TableCell>
                  <TableCell className="text-right text-slate-500 dark:text-slate-400 font-bold tabular-nums text-xs">
                    {formatRupiah(txn.runningBalance || 0)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(getStatusColor(txn.state), "rounded font-black text-[8px] uppercase tracking-widest h-5 px-1.5")}>
                      {txn.state}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-slate-500">
                    <Search className="h-8 w-8 opacity-20" />
                    <p className="text-xs font-bold uppercase tracking-widest opacity-50">No transactions yet</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Showing 1-{transactions.length} of {transactions.length} transactions
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-slate-200 dark:border-slate-700" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="h-8 px-3 rounded-lg border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-black text-[9px] uppercase tracking-widest">
            1
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-slate-200 dark:border-slate-700" disabled>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
