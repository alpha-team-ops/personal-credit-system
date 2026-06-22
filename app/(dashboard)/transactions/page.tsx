'use client'

import { useState } from 'react'
import { CreditLimitBar } from '@/components/transactions/credit-limit-bar'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import { TransactionLedger } from '@/components/transactions/transaction-ledger'
import { cn } from '@/lib/utils'
import { typography } from '@/lib/design-tokens'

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

const MOCK_TRANSACTIONS: Transaction[] = [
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
]


export default function TransactionsPage() {
  const [dateRange, setDateRange] = useState('all')
  const [state, setState] = useState('all')
  const [type, setType] = useState('all')

  // Filter transactions
  const filteredTransactions = MOCK_TRANSACTIONS.filter((txn) => {
    // Date filter
    if (dateRange !== 'all') {
      const today = new Date()
      const txnDate = new Date(txn.date)
      
      if (dateRange === 'today') {
        if (txnDate.toDateString() !== today.toDateString()) return false
      } else if (dateRange === 'week') {
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        if (txnDate < weekAgo) return false
      } else if (dateRange === 'month') {
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
        if (txnDate < monthAgo) return false
      } else if (dateRange === 'quarter') {
        const quarterAgo = new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000)
        if (txnDate < quarterAgo) return false
      }
    }

    // State filter
    if (state !== 'all' && txn.state !== state) return false

    // Type filter
    if (type !== 'all' && txn.type !== type) return false

    return true
  })

  const handleReset = () => {
    setDateRange('all')
    setState('all')
    setType('all')
  }

  return (
    <div className="space-y-10 pb-10">
      {/* Page Header */}
      <div>
        <h1 className={`${typography.pageTitle} text-slate-900 dark:text-slate-100`}>Transactions</h1>
        <p className={typography.pageSubtitle}>View and manage all your credit transactions</p>
      </div>

      {/* Credit Limit Bar */}
      <CreditLimitBar
        totalLimit={5000000}
        usedAmount={1200000}
      />

      {/* Filters */}
      <TransactionFilters
        dateRange={dateRange}
        state={state}
        type={type}
        onDateRangeChange={setDateRange}
        onStateChange={setState}
        onTypeChange={setType}
        onReset={handleReset}
      />

      {/* Transaction Ledger */}
      <TransactionLedger transactions={filteredTransactions} />

      {/* No results message */}
      {filteredTransactions.length === 0 && (
        <div className={cn(
          "rounded-2xl p-16 text-center border transition-all duration-300",
          "bg-white dark:bg-slate-900/40",
          "border-slate-200 dark:border-slate-700/50"
        )}>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">No transactions found matching your filters.</p>
          <button
            onClick={handleReset}
            className="mt-6 px-6 py-2 rounded-xl bg-emerald-500 text-white font-bold text-sm hover:bg-emerald-600 transition-all active:scale-[0.98]"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  )
}
