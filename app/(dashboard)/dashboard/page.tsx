'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/lib/toast-context'
import { CreditLimitCard } from '@/components/dashboard/credit-limit-card'
import { CurrentBillCard } from '@/components/dashboard/current-bill-card'
import { ActiveInstallmentsCard } from '@/components/dashboard/active-installments-card'
import { BotMessageCard } from '@/components/dashboard/bot-message-card'
import { NetWorthCard } from '@/components/dashboard/net-worth-card'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { TransactionModal } from '@/components/transactions/transaction-modal'
import { formatRupiah } from '@/lib/utils'

export default function DashboardPage() {
  const { user } = useAuth()
  const { addToast } = useToast()
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false)

  const handleTransactionSubmit = (data: any) => {
    console.log('[Dashboard] Transaction created:', data)
    addToast({
      type: 'success',
      title: 'Transaction recorded successfully',
      description: `${data.description} - ${formatRupiah(data.amount)}`,
      duration: 3000,
    })
    setIsTransactionModalOpen(false)
  }

  return (
    <div className="space-y-6 sm:space-y-8 pb-24 sm:pb-10 px-0 sm:px-0">
      {/* BARIS 1: HEADER DASHBOARD */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-none">
            Welcome back, {user?.fullName?.split(' ')[0] || 'John'}! 👋
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Here&apos;s your financial overview for today
          </p>
        </div>
      </div>

      {/* BARIS 2: OVERVIEW CARDS (3 Kolom) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <NetWorthCard
          totalAssets={35000000}
          totalDebt={15000000}
        />
        <CreditLimitCard
          totalLimit={5000000}
          usedAmount={1200000}
        />
        <CurrentBillCard
          billId="bill-2026-03"
          totalAmount={2500000}
          dueDate={new Date('2026-03-31')}
          paidAmount={0}
        />
      </div>

      {/* BARIS 3: QUICK ACTIONS + DETAILS (2 Kolom) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-1">
          <QuickActions
            onAddTransaction={() => setIsTransactionModalOpen(true)}
            onUpdateCash={() => addToast({ type: 'info', title: 'Cash update coming soon', duration: 3000 })}
            onPayBill={() => setIsTransactionModalOpen(true)}
            onViewBills={() => window.location.href = '/bills'}
          />
        </div>
        <div className="lg:col-span-2">
          <ActiveInstallmentsCard />
        </div>
      </div>

      {/* BARIS 4: RECENT ACTIVITY + BOT STATUS (2 Kolom) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
        <div className="lg:col-span-1">
          <BotMessageCard />
        </div>
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={() => setIsTransactionModalOpen(false)}
        onSubmit={handleTransactionSubmit}
        creditLimit={5000000}
        currentUtilization={1200000}
      />
    </div>
  )
}
