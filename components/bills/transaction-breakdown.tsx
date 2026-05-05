'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn, formatRupiah, formatDate, getStatusColor } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  state: string;
}

interface TransactionBreakdownProps {
  transactions?: Transaction[];
}

export function TransactionBreakdown({
  transactions = [
    {
      id: 'txn-1',
      date: new Date('2026-05-01'),
      description: 'Online Shopping - Electronics',
      amount: 450000,
      type: 'debit',
      state: 'BILLED',
    },
    {
      id: 'txn-2',
      date: new Date('2026-04-30'),
      description: 'Restaurant - Dinner',
      amount: 125000,
      type: 'debit',
      state: 'BILLED',
    },
    {
      id: 'txn-3',
      date: new Date('2026-04-28'),
      description: 'Grocery Store',
      amount: 245000,
      type: 'debit',
      state: 'BILLED',
    },
    {
      id: 'txn-4',
      date: new Date('2026-04-25'),
      description: 'Gas Station - Fuel',
      amount: 180000,
      type: 'debit',
      state: 'BILLED',
    },
    {
      id: 'txn-5',
      date: new Date('2026-04-20'),
      description: 'Subscription Service',
      amount: 54900,
      type: 'debit',
      state: 'BILLED',
    },
  ],
}: TransactionBreakdownProps) {
  const totalAmount = transactions.reduce((sum, txn) => sum + txn.amount, 0)

  return (
    <div className={cn(
      'rounded-2xl p-6 backdrop-blur-md border transition-all duration-300',
      'bg-white dark:bg-slate-900/40',
      'border-slate-200 dark:border-slate-700/50'
    )}>
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 tracking-tight">Transaction Breakdown</h3>

      {/* Mobile List View */}
      <div className="md:hidden space-y-4">
        {transactions.map((txn) => (
          <div key={txn.id} className="p-4 rounded-xl bg-slate-800/20 dark:bg-slate-800/20 light:bg-slate-50 border border-slate-700/30 dark:border-slate-700/30 light:border-slate-100 transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{formatDate(txn.date)}</span>
              <Badge className={cn(getStatusColor(txn.state), "text-[9px] px-2 py-0.5 font-bold uppercase")}>
                {txn.state}
              </Badge>
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2 truncate">{txn.description}</p>
            <p className={cn(
              "text-lg font-black tabular-nums",
              txn.type === 'credit' ? 'text-emerald-500' : 'text-red-500'
            )}>
              {txn.type === 'credit' ? '+' : ''}{formatRupiah(txn.amount)}
            </p>
          </div>
        ))}
        <div className="pt-4 border-t border-slate-700/50 mt-6 flex justify-between items-center">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total</span>
          <span className="text-xl font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(totalAmount)}</span>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Date</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => (
              <TableRow
                key={txn.id}
                className="border-slate-700/30 dark:border-slate-700/30 light:border-slate-100 hover:bg-slate-800/30 dark:hover:bg-slate-800/30 light:hover:bg-slate-50 transition-colors"
              >
                <TableCell className="text-slate-600 dark:text-slate-400 whitespace-nowrap font-medium text-sm">
                  {formatDate(txn.date)}
                </TableCell>
                <TableCell className="text-slate-900 dark:text-slate-100 font-semibold">
                  <div className="max-w-md truncate">{txn.description}</div>
                </TableCell>
                <TableCell className={cn(
                  "text-right font-black tabular-nums whitespace-nowrap",
                  txn.type === 'credit' ? 'text-emerald-500' : 'text-red-500'
                )}>
                  {txn.type === 'credit' ? '+' : ''}{formatRupiah(txn.amount)}
                </TableCell>
                <TableCell className="text-center">
                  <Badge className={cn(getStatusColor(txn.state), "rounded-lg font-black text-[10px] uppercase tracking-widest")}>
                    {txn.state}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}

            <TableRow className="border-t-2 border-slate-600/50 font-black hover:bg-transparent">
              <TableCell colSpan={2} className="text-slate-900 dark:text-slate-100 py-6 uppercase tracking-widest text-sm">
                Total Transactions
              </TableCell>
              <TableCell className="text-right py-6 text-slate-900 dark:text-slate-100 text-xl tabular-nums">
                {formatRupiah(totalAmount)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
