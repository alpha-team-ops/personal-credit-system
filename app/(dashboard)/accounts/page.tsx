'use client'

import { useState } from 'react'
import { AccountCard } from '@/components/accounts/account-card'
import { AccountDetails } from '@/components/accounts/account-details'
import { TransactionsTable } from '@/components/accounts/transactions-table'
import { AccountModal } from '@/components/accounts/account-modal'
import { useToast } from '@/lib/toast-context'
import { Plus, Wallet, Clock, TrendingUp } from 'lucide-react'
import { cn, formatRupiah } from '@/lib/utils'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'

interface Account {
  id: string;
  name: string;
  type: 'bank' | 'ewallet' | 'cash' | 'virtual';
  balance: number;
  accountNumber?: string;
  updatedAt?: string;
}

const MOCK_ACCOUNTS: Account[] = [
  { id: 'acc-1', name: 'BCA Checking', type: 'bank', balance: 2500000, accountNumber: '4532', updatedAt: '2m ago' },
  { id: 'acc-2', name: 'GoPay', type: 'ewallet', balance: 750000, updatedAt: '1h ago' },
  { id: 'acc-3', name: 'Cash on Hand', type: 'cash', balance: 1200000, updatedAt: 'Just now' },
  { id: 'acc-4', name: 'Virtual Account', type: 'virtual', balance: 5000000, updatedAt: '3h ago' },
]

const SPARKLINE_DATA = [
  { value: 8200000 },
  { value: 8500000 },
  { value: 8300000 },
  { value: 8800000 },
  { value: 9100000 },
  { value: 9450000 },
]

const MOCK_TRANSACTIONS = {
  'acc-1': [
    { id: 'txn-1', date: new Date('2026-05-03'), description: 'Kopi Kenangan', amount: 35000, type: 'debit' as const, state: 'UNBILLED', category: 'food' as const, sourceAccount: 'BCA Checking', runningBalance: 2465000 },
    { id: 'txn-2', date: new Date('2026-05-02'), description: 'Salary Deposit', amount: 5000000, type: 'credit' as const, state: 'PAID', category: 'salary' as const, sourceAccount: 'BCA Checking', runningBalance: 2500000 },
    { id: 'txn-3', date: new Date('2026-05-01'), description: 'E-Commerce Purchase', amount: 450000, type: 'debit' as const, state: 'BILLED', category: 'shopping' as const, sourceAccount: 'BCA Checking', runningBalance: -2500000 },
  ],
  'acc-2': [
    { id: 'txn-4', date: new Date('2026-05-03'), description: 'Grab Ride', amount: 45000, type: 'debit' as const, state: 'UNBILLED', category: 'other' as const, sourceAccount: 'GoPay', runningBalance: 705000 },
    { id: 'txn-5', date: new Date('2026-05-02'), description: 'GoFood Order', amount: 68000, type: 'debit' as const, state: 'UNBILLED', category: 'food' as const, sourceAccount: 'GoPay', runningBalance: 750000 },
  ],
  'acc-3': [
    { id: 'txn-6', date: new Date('2026-05-03'), description: 'ATM Withdrawal', amount: 1000000, type: 'debit' as const, state: 'UNBILLED', category: 'other' as const, sourceAccount: 'Cash on Hand', runningBalance: 1200000 },
  ],
  'acc-4': [
    { id: 'txn-7', date: new Date('2026-05-03'), description: 'Client Payment', amount: 10000000, type: 'credit' as const, state: 'PAID', category: 'salary' as const, sourceAccount: 'Virtual Account', runningBalance: 5000000 },
  ],
}

export default function AccountsPage() {
  const [selectedAccountId, setSelectedAccountId] = useState('acc-1')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { addToast } = useToast()
  const [accounts, setAccounts] = useState(MOCK_ACCOUNTS)
  
  const selectedAccount = accounts.find(acc => acc.id === selectedAccountId)
  const accountTransactions = MOCK_TRANSACTIONS[selectedAccountId as keyof typeof MOCK_TRANSACTIONS] || []

  const totalValue = accounts.reduce((sum, acc) => sum + acc.balance, 0)

  const handleAddAccount = (formData: any) => {
    const newAccount: Account = {
      id: `acc-${Date.now()}`,
      name: formData.name,
      type: formData.type,
      balance: formData.initialBalance || 0,
      accountNumber: formData.accountNumber,
      updatedAt: 'Just now',
    }
    setAccounts([...accounts, newAccount])
    addToast({
      type: 'success',
      title: 'Account connected',
      description: `${formData.name} connected successfully`,
      duration: 3000,
    })
  }

  const handleDeleteAccount = (id: string) => {
    const accountToDelete = accounts.find(acc => acc.id === id)
    setAccounts(accounts.filter(acc => acc.id !== id))
    if (selectedAccountId === id) {
      const remaining = accounts.filter(acc => acc.id !== id)
      setSelectedAccountId(remaining.length > 0 ? remaining[0].id : '')
    }
    addToast({
      type: 'info',
      title: 'Account removed',
      description: `${accountToDelete?.name} has been disconnected`,
      duration: 3000,
    })
  }

  return (
    <div className="space-y-10 pb-20">
      {/* BARIS 1: HEADER + TOTAL PORTFOLIO */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none uppercase">Accounts</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Manage your bank, e-wallet, and cash accounts</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
            <Clock className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Last updated: Today, 08:30 AM</span>
          </div>
        </div>

        <div className={cn(
          "rounded-3xl p-6 md:p-8 backdrop-blur-md border overflow-hidden relative group transition-all duration-300",
          "bg-white dark:bg-slate-900",
          "border-slate-800 dark:border-slate-800 "
        )}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
            <div className="flex items-center gap-6">
              <div className="h-16 w-16 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <Wallet className="h-8 w-8" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Portfolio Value</p>
                <h2 className="text-4xl font-black text-emerald-500 tabular-nums tracking-tighter leading-none">{formatRupiah(totalValue)}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  <span className="text-[10px] font-bold text-emerald-500 uppercase">+Rp 250.000 (2.4%) this week</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-10">
              <div className="hidden lg:grid grid-cols-2 gap-x-8 gap-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Bank</span>
                  <span className="text-[11px] font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(2500000)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">E-Wallet</span>
                  <span className="text-[11px] font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(750000)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Cash</span>
                  <span className="text-[11px] font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(1200000)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Virtual</span>
                  <span className="text-[11px] font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(5000000)}</span>
                </div>
              </div>
              <div className="h-16 w-32 md:w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SPARKLINE_DATA}>
                    <defs>
                      <linearGradient id="sparklineColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#sparklineColor)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BARIS 2: ACCOUNT CARDS (Responsive Grid) */}
      <div className="space-y-6">
        <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">My Accounts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {accounts.map((account) => (
            <div key={account.id}>
              <AccountCard
                id={account.id}
                name={account.name}
                type={account.type}
                balance={account.balance}
                accountNumber={account.accountNumber}
                updatedAt={account.updatedAt}
                isSelected={selectedAccountId === account.id}
                onClick={setSelectedAccountId}
              />
            </div>
          ))}
          <button
            onClick={() => setIsModalOpen(true)}
            className={cn(
              'rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 h-full min-h-[160px]',
              'border-slate-300 dark:border-slate-800 bg-transparent text-slate-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:text-emerald-500',
              'group active:scale-[0.98]'
            )}
          >
            <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
              <Plus className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-widest leading-none">Connect New</p>
              <p className="text-[8px] font-bold text-slate-500 mt-1 uppercase">Bank, E-Wallet or Cash</p>
            </div>
          </button>
        </div>
      </div>

      {/* BARIS 3 & 4: DETAILS + TRANSACTIONS */}
      {selectedAccount && (
        <div className="space-y-10">
          <AccountDetails
            accountId={selectedAccount.id}
            accountName={selectedAccount.name}
            accountType={selectedAccount.type.toUpperCase()}
            type={selectedAccount.type}
            balance={selectedAccount.balance}
            onDelete={handleDeleteAccount}
            chartData={[
              { date: 'Mon', balance: selectedAccount.balance * 0.95 },
              { date: 'Tue', balance: selectedAccount.balance * 0.97 },
              { date: 'Wed', balance: selectedAccount.balance * 0.92 },
              { date: 'Thu', balance: selectedAccount.balance * 1.02 },
              { date: 'Fri', balance: selectedAccount.balance },
              { date: 'Sat', balance: selectedAccount.balance * 0.99 },
              { date: 'Sun', balance: selectedAccount.balance },
            ]}
          />

          <TransactionsTable
            transactions={accountTransactions}
            title={`Recent Transactions - ${selectedAccount.name}`}
          />
        </div>
      )}

      <AccountModal
        isOpen={isModalOpen}
        mode="add"
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddAccount}
      />
    </div>
  )
}
