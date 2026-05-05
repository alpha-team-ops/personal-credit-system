'use client'

import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface InstallmentSchedule {
  month: number;
  dueDate: Date;
  principal: number;
  interest: number;
  adminFee: number;
  totalAmount: number;
  paid: boolean;
}

interface Installment {
  id: string;
  name: string;
  principal: number;
  interestRate: number;
  adminFee: number;
  months: number;
  currentMonth: number;
  schedule: InstallmentSchedule[];
}

interface InstallmentSectionProps {
  installments?: Installment[];
}

export function InstallmentSection({
  installments = [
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
}: InstallmentSectionProps) {
  return (
    <div className="space-y-6">
      {installments.map((inst) => {
        const progress = (inst.currentMonth / inst.months) * 100
        const totalInterest = inst.principal * (inst.interestRate / 100)

        return (
          <div
            key={inst.id}
            className={cn(
              'rounded-2xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300',
              'bg-white dark:bg-slate-900/40',
              'border-slate-200 dark:border-slate-700/50'
            )}
          >
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Installment Plan</p>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">{inst.name}</h3>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">ID: {inst.id}</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-black text-xs uppercase tracking-widest">
                  {inst.currentMonth} / {inst.months} Months
                </div>
              </div>

              <div className="space-y-3 bg-slate-800/20 dark:bg-slate-800/20 light:bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span>Repayment Progress</span>
                  <span className="text-slate-900 dark:text-slate-100">{progress.toFixed(0)}%</span>
                </div>
                <Progress value={progress} className="h-2.5 bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>

            {/* Summary Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8 pb-8 border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Principal</p>
                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatRupiah(inst.principal)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Interest Rate</p>
                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tabular-nums">{inst.interestRate}%</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Total Interest</p>
                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatRupiah(totalInterest)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Admin Fee</p>
                <p className="text-lg font-black text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatRupiah(inst.adminFee)}
                </p>
              </div>
            </div>

            {/* Payment Schedule */}
            <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest mb-6">Payment Schedule</h4>
            
            {/* Mobile Schedule List */}
            <div className="md:hidden space-y-4">
              {inst.schedule.map((sch) => (
                <div key={sch.month} className="p-4 rounded-xl bg-slate-800/10 dark:bg-slate-800/10 light:bg-slate-50 border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Month {sch.month}</span>
                    <Badge className={cn(
                      "text-[9px] px-2 py-0.5 font-black uppercase rounded-lg",
                      sch.paid ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                    )}>
                      {sch.paid ? 'Paid' : 'Pending'}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 mb-1">Due Date</p>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{formatDate(sch.dueDate)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 mb-1">Total Amount</p>
                      <p className="text-lg font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(sch.totalAmount)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Schedule Table */}
            <div className="hidden md:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700/50 hover:bg-transparent">
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest w-16">Month</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Due Date</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Principal</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Interest</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Fee</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Total</TableHead>
                    <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inst.schedule.map((sch) => (
                    <TableRow
                      key={sch.month}
                      className="border-slate-100 dark:border-slate-800 hover:bg-slate-800/30 dark:hover:bg-slate-800/30 light:hover:bg-slate-50 transition-colors"
                    >
                      <TableCell className="text-slate-900 dark:text-slate-100 font-black text-xs">
                        M{sch.month}
                      </TableCell>
                      <TableCell className="text-slate-600 dark:text-slate-400 whitespace-nowrap font-semibold text-xs">
                        {formatDate(sch.dueDate)}
                      </TableCell>
                      <TableCell className="text-right text-slate-600 dark:text-slate-400 tabular-nums text-xs">
                        {formatRupiah(sch.principal)}
                      </TableCell>
                      <TableCell className="text-right text-slate-600 dark:text-slate-400 tabular-nums text-xs">
                        {formatRupiah(sch.interest)}
                      </TableCell>
                      <TableCell className="text-right text-slate-600 dark:text-slate-400 tabular-nums text-xs">
                        {formatRupiah(sch.adminFee)}
                      </TableCell>
                      <TableCell className="text-right font-black text-slate-900 dark:text-slate-100 tabular-nums text-sm">
                        {formatRupiah(sch.totalAmount)}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          className={cn(
                            "rounded-lg font-black text-[9px] uppercase tracking-widest",
                            sch.paid
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                              : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                          )}
                        >
                          {sch.paid ? 'Paid' : 'Pending'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )
      })}
    </div>
  )
}
