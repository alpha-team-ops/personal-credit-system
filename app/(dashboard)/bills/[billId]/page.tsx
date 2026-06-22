import { BillDetailHeader } from '@/components/bills/bill-detail-header'
import { TransactionBreakdown } from '@/components/bills/transaction-breakdown'
import { InstallmentSection } from '@/components/bills/installment-section'
import { PenaltyBox } from '@/components/bills/penalty-box'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { typography } from '@/lib/design-tokens'

interface BillData {
  id: string;
  period: string;
  status: 'BILLED' | 'OVERDUE' | 'PAID';
  totalAmount: number;
  dueDate: Date;
  createdAt: Date;
  transactions: Array<{
    id: string;
    date: Date;
    description: string;
    amount: number;
    type: 'debit' | 'credit';
    state: string;
  }>;
  installments: Array<{
    id: string;
    name: string;
    principal: number;
    interestRate: number;
    adminFee: number;
    months: number;
    currentMonth: number;
    schedule: Array<{
      month: number;
      dueDate: Date;
      principal: number;
      interest: number;
      adminFee: number;
      totalAmount: number;
      paid: boolean;
    }>;
  }>;
}

const MOCK_BILLS: Record<string, BillData> = {
  'bill-2026-03': {
    id: 'bill-2026-03',
    period: 'March 2026',
    status: 'BILLED',
    totalAmount: 2500000,
    dueDate: new Date('2026-03-31'),
    createdAt: new Date('2026-03-01'),
    transactions: [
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
    installments: [
      {
        id: 'inst-001',
        name: 'iPhone 15 Pro',
        principal: 15000000,
        interestRate: 2.5,
        adminFee: 500000,
        months: 12,
        currentMonth: 4,
        schedule: [
          {
            month: 1,
            dueDate: new Date('2026-01-31'),
            principal: 1250000,
            interest: 375000,
            adminFee: 500000,
            totalAmount: 2125000,
            paid: true,
          },
          {
            month: 2,
            dueDate: new Date('2026-02-28'),
            principal: 1250000,
            interest: 365000,
            adminFee: 0,
            totalAmount: 1615000,
            paid: true,
          },
          {
            month: 3,
            dueDate: new Date('2026-03-31'),
            principal: 1250000,
            interest: 355000,
            adminFee: 0,
            totalAmount: 1605000,
            paid: true,
          },
          {
            month: 4,
            dueDate: new Date('2026-04-30'),
            principal: 1250000,
            interest: 345000,
            adminFee: 0,
            totalAmount: 1595000,
            paid: false,
          },
        ],
      },
    ],
  },
  'bill-2026-02': {
    id: 'bill-2026-02',
    period: 'February 2026',
    status: 'OVERDUE',
    totalAmount: 3200000,
    dueDate: new Date('2026-02-28'),
    createdAt: new Date('2026-02-01'),
    transactions: [
      {
        id: 'txn-6',
        date: new Date('2026-02-25'),
        description: 'Hotel Booking - Business Trip',
        amount: 1200000,
        type: 'debit',
        state: 'BILLED',
      },
      {
        id: 'txn-7',
        date: new Date('2026-02-20'),
        description: 'Flight Ticket - Round Trip',
        amount: 1500000,
        type: 'debit',
        state: 'BILLED',
      },
      {
        id: 'txn-8',
        date: new Date('2026-02-15'),
        description: 'Restaurant - Team Lunch',
        amount: 500000,
        type: 'debit',
        state: 'BILLED',
      },
    ],
    installments: [],
  },
}

export default async function BillDetailPage({
  params,
}: {
  params: Promise<{ billId: string }>
}) {
  const { billId } = await params
  const bill = MOCK_BILLS[billId]

  if (!bill) {
    return (
      <div className="space-y-6">
        <Link
          href="/bills"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Bills
        </Link>

        <div className="rounded-xl bg-slate-900/70 backdrop-blur-md border border-slate-700 p-12 text-center">
          <p className="text-slate-400 text-lg">Bill not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link
        href="/bills"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Bills
      </Link>

      {/* Header */}
      <BillDetailHeader
        period={bill.period}
        status={bill.status}
        totalAmount={bill.totalAmount}
        dueDate={bill.dueDate}
        createdAt={bill.createdAt}
      />

      {/* Penalty Box (only for OVERDUE bills) */}
      {bill.status === 'OVERDUE' && (
        <PenaltyBox
          dueDate={bill.dueDate}
          dailyPenalty={50000}
          isFrozen={true}
          frozenReason="Account locked due to payment overdue"
        />
      )}

      {/* Transaction Breakdown */}
      <TransactionBreakdown transactions={bill.transactions} />

      {/* Installment Section */}
      {bill.installments.length > 0 && (
        <div>
          <h2 className={`${typography.cardTitle} mb-6`}>Installment Plans</h2>
          <InstallmentSection installments={bill.installments} />
        </div>
      )}
    </div>
  )
}
