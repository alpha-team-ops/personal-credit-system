'use client'

import { useState, Fragment } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { cn, formatRupiah, formatDate, formatDateWithTime, getStatusColor } from '@/lib/utils'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  sourceAccount: string;
  state: string;
  type: 'debit' | 'credit';
  installmentId?: string;
}

interface TransactionLedgerProps {
  transactions?: Transaction[];
}

export function TransactionLedger({
  transactions = [
    {
      id: 'txn-001',
      date: new Date('2026-05-03 14:30:00'),
      description: 'Coffee Shop - Kopi Kenangan',
      amount: 35000,
      sourceAccount: 'BCA Checking',
      state: 'UNBILLED',
      type: 'debit',
    },
    {
      id: 'txn-002',
      date: new Date('2026-05-02 09:15:00'),
      description: 'Salary Deposit - May 2026',
      amount: 5000000,
      sourceAccount: 'BCA Checking',
      state: 'PAID',
      type: 'credit',
    },
    {
      id: 'txn-003',
      date: new Date('2026-05-01 18:45:00'),
      description: 'Online Shopping - Electronics',
      amount: 450000,
      sourceAccount: 'GoPay',
      state: 'BILLED',
      type: 'debit',
      installmentId: 'inst-001',
    },
    {
      id: 'txn-004',
      date: new Date('2026-04-30 20:00:00'),
      description: 'Restaurant - Dinner with Friends',
      amount: 125000,
      sourceAccount: 'Cash Wallet',
      state: 'BILLED',
      type: 'debit',
    },
    {
      id: 'txn-005',
      date: new Date('2026-04-28 16:30:00'),
      description: 'ATM Withdrawal',
      amount: 500000,
      sourceAccount: 'BCA Checking',
      state: 'UNBILLED',
      type: 'debit',
    },
    {
      id: 'txn-006',
      date: new Date('2026-04-27 12:00:00'),
      description: 'Grocery Store - Weekly Shopping',
      amount: 245000,
      sourceAccount: 'GoPay',
      state: 'BILLED',
      type: 'debit',
    },
    {
      id: 'txn-007',
      date: new Date('2026-04-25 10:30:00'),
      description: 'Freelance Income',
      amount: 2000000,
      sourceAccount: 'Virtual Account',
      state: 'PAID',
      type: 'credit',
    },
    {
      id: 'txn-008',
      date: new Date('2026-04-24 15:45:00'),
      description: 'Subscription - Streaming Service',
      amount: 54900,
      sourceAccount: 'BCA Checking',
      state: 'BILLED',
      type: 'debit',
    },
    {
      id: 'txn-009',
      date: new Date('2026-04-23 08:00:00'),
      description: 'Gym Membership - Monthly',
      amount: 199000,
      sourceAccount: 'Cash Wallet',
      state: 'UNBILLED',
      type: 'debit',
    },
    {
      id: 'txn-010',
      date: new Date('2026-04-20 14:20:00'),
      description: 'Gas Station - Fuel',
      amount: 180000,
      sourceAccount: 'GoPay',
      state: 'BILLED',
      type: 'debit',
    },
  ],
}: TransactionLedgerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className={cn(
      "rounded-2xl p-6 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Transaction Ledger</h3>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/50 hover:bg-transparent">
              <TableHead className="w-8"></TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Date</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Account</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Status</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => (
              <Fragment key={txn.id}>
                <TableRow
                  className={cn(
                    "border-slate-700/30 dark:border-slate-700/30 light:border-slate-100 transition-colors cursor-pointer",
                    expandedId === txn.id ? "bg-slate-800/20 dark:bg-slate-800/20 light:bg-slate-50" : "hover:bg-slate-800/10 dark:hover:bg-slate-800/10 light:hover:bg-slate-50/50"
                  )}
                  onClick={() => toggleExpand(txn.id)}
                >
                  <TableCell className="text-center">
                    {expandedId === txn.id ? (
                      <ChevronUp className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400 whitespace-nowrap font-bold text-xs tabular-nums">
                    {formatDate(txn.date)}
                  </TableCell>
                  <TableCell className="text-slate-900 dark:text-slate-100 font-black text-sm">
                    <div className="max-w-xs truncate tracking-tight">{txn.description}</div>
                  </TableCell>
                  <TableCell className="text-slate-500 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    {txn.sourceAccount}
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-black tabular-nums whitespace-nowrap text-sm",
                    txn.type === 'credit' ? 'text-emerald-500' : 'text-red-500'
                  )}>
                    {txn.type === 'credit' ? '+' : '-'}{formatRupiah(txn.amount)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(getStatusColor(txn.state), "rounded-lg font-black text-[9px] uppercase tracking-widest")}>
                      {txn.state}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={cn(
                      "text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest",
                      txn.type === 'credit'
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-500 border border-red-500/20'
                    )}>
                      {txn.type === 'credit' ? 'Credit' : 'Debit'}
                    </span>
                  </TableCell>
                </TableRow>

                {/* Expandable detail row */}
                {expandedId === txn.id && (
                  <TableRow className="border-none bg-transparent">
                    <TableCell colSpan={7} className="p-0">
                      <div className="mx-6 mb-6 p-6 rounded-2xl bg-slate-800/10 dark:bg-slate-800/20 light:bg-slate-50/80 border border-slate-700/20 dark:border-slate-700/20  shadow-inner">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                          <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Transaction ID</p>
                            <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">{txn.id}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Full Timestamp</p>
                            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{formatDateWithTime(txn.date)}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Source Account</p>
                            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{txn.sourceAccount}</p>
                          </div>
                          {txn.installmentId && (
                            <div>
                              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Installment Plan</p>
                              <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[9px] font-black uppercase">
                                {txn.installmentId}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
