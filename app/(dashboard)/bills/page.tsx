'use client'

import { useState } from 'react'
import { BillCard } from '@/components/bills/bill-card'
import { BillCalendar } from '@/components/bills/bill-calendar'
import { BillBreakdown } from '@/components/bills/bill-breakdown'
import { PaymentSimulation } from '@/components/bills/payment-simulation'
import { AutoDebitModal } from '@/components/bills/auto-debit-modal'
import { cn, formatRupiah } from '@/lib/utils'
import { 
  AlertTriangle, 
  FileText, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  BarChart3, 
  Settings, 
  ChevronRight,
  Receipt,
  Download,
  ShieldCheck,
  Zap
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const MOCK_BILLS = [
  {
    id: 'bill-2026-03',
    period: 'March 2026',
    totalAmount: 2500000,
    dueDate: new Date('2026-03-15'),
    status: 'BILLED' as const,
    transactionCount: 5,
  },
  {
    id: 'bill-2026-02',
    period: 'February 2026',
    totalAmount: 3200000,
    dueDate: new Date('2026-02-10'),
    status: 'OVERDUE' as const,
    transactionCount: 7,
  },
  {
    id: 'bill-2026-01',
    period: 'January 2026',
    totalAmount: 2800000,
    dueDate: new Date('2026-01-15'),
    status: 'PAID' as const,
    transactionCount: 6,
  },
]

const MOCK_TRANSACTIONS = [
  { date: new Date('2026-03-01'), description: 'Tokopedia - Electronics', amount: 1200000, category: 'Shopping' },
  { date: new Date('2026-03-05'), description: 'Starbucks Coffee', amount: 55000, category: 'Food' },
  { date: new Date('2026-03-10'), description: 'IKEA - Desk Lamp', amount: 450000, category: 'Shopping' },
  { date: new Date('2026-03-12'), description: 'Netflix Monthly', amount: 186000, category: 'Services' },
  { date: new Date('2026-03-14'), description: 'Spotify Family', amount: 79000, category: 'Services' },
]

const MOCK_INSTALLMENTS = [
  { name: 'MacBook Pro 14"', month: 3, totalMonths: 12, amount: 2050000 },
  { name: 'Ergo Chair', month: 1, totalMonths: 6, amount: 1250000 },
]

const MOCK_MARKERS = [
  { date: new Date('2026-03-15'), status: 'UPCOMING' as const, amount: 2500000, title: 'March Bill' },
  { date: new Date('2026-02-10'), status: 'OVERDUE' as const, amount: 3200000, title: 'Feb Bill' },
  { date: new Date('2026-01-15'), status: 'PAID' as const, amount: 2800000, title: 'Jan Bill' },
]

export default function BillsPage() {
  const [activeTab, setActiveTab] = useState('statements')
  const [selectedBillId, setSelectedBillId] = useState(MOCK_BILLS[0].id)
  const [isAutoDebitOpen, setIsAutoDebitOpen] = useState(false)

  const selectedBill = MOCK_BILLS.find(b => b.id === selectedBillId) || MOCK_BILLS[0]

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      <AutoDebitModal isOpen={isAutoDebitOpen} onClose={() => setIsAutoDebitOpen(false)} />

      {/* Header & Quick Stats */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Billing Center</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Manage statements, simulations, and auto-payments</p>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest px-6 bg-white dark:bg-slate-900/50 backdrop-blur-sm">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
             </Button>
             <Button 
              onClick={() => setIsAutoDebitOpen(true)}
              className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20"
             >
                <Settings className="h-4 w-4 mr-2" />
                Setup Auto-Debit
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 rounded-[2rem] p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white flex flex-col justify-between h-48 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
               <Receipt className="h-20 w-20" />
            </div>
            <p className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.2em]">Total Due (March)</p>
            <div>
              <p className="text-5xl font-black tabular-nums tracking-tighter text-amber-500">{formatRupiah(selectedBill.totalAmount)}</p>
              <div className="flex items-center gap-2 mt-4">
                 <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[9px] font-black uppercase tracking-widest py-1 px-3">Due: 15 March 2026</Badge>
                 <span className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Across {selectedBill.transactionCount} Items</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] p-6 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-48 shadow-sm">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Auto-Debit Status</p>
            <div className="space-y-3">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                     <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">ACTIVE</span>
               </div>
               <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">Source: BCA Main Account<br />Full Payment Enabled</p>
            </div>
          </div>

          <div className="rounded-[2rem] p-6 bg-emerald-500 text-white flex flex-col justify-between h-48 shadow-xl shadow-emerald-500/20">
            <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Last Month Status</p>
            <div className="space-y-2">
               <CheckCircle2 className="h-10 w-10 opacity-30" />
               <p className="text-xl font-black tracking-tight leading-tight uppercase">Fully Settled<br />Jan 2026</p>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="statements" className="space-y-10" onValueChange={setActiveTab}>
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-2">
           <TabsList className="bg-transparent h-auto p-0 gap-8">
              <TabsTrigger value="statements" className="p-0 h-10 bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent rounded-none text-xs font-black uppercase tracking-widest text-slate-400 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100 transition-all">Statements</TabsTrigger>
              <TabsTrigger value="calendar" className="p-0 h-10 bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent rounded-none text-xs font-black uppercase tracking-widest text-slate-400 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100 transition-all">Bill Calendar</TabsTrigger>
           </TabsList>
           
           {activeTab === 'statements' && (
              <div className="flex items-center gap-2">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Period:</span>
                 <Badge className="bg-blue-500/10 text-blue-500 border-none font-black text-[10px] uppercase tracking-widest">{selectedBill.period}</Badge>
              </div>
           )}
        </div>

        <TabsContent value="statements" className="space-y-12 animate-in fade-in duration-500">
           <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
              {/* Left Sidebar: Bill List */}
              <div className="space-y-6">
                 <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Past Statements</h2>
                 <div className="space-y-3">
                    {MOCK_BILLS.map(bill => (
                      <div 
                        key={bill.id}
                        onClick={() => setSelectedBillId(bill.id)}
                        className={cn(
                          "p-4 rounded-2xl border cursor-pointer transition-all duration-300 group",
                          selectedBillId === bill.id 
                            ? "bg-blue-500/10 border-blue-500/30 ring-1 ring-blue-500/20 shadow-lg shadow-blue-500/5" 
                            : "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                        )}
                      >
                         <div className="flex items-center justify-between mb-2">
                            <p className={cn(
                              "text-xs font-black tracking-tight",
                              selectedBillId === bill.id ? "text-blue-500" : "text-slate-900 dark:text-slate-100"
                            )}>{bill.period}</p>
                            <ChevronRight className={cn(
                              "h-3 w-3 transition-transform",
                              selectedBillId === bill.id ? "text-blue-500 translate-x-1" : "text-slate-400"
                            )} />
                         </div>
                         <div className="flex items-center justify-between">
                            <p className="text-sm font-black text-slate-900 dark:text-slate-100 tabular-nums">{formatRupiah(bill.totalAmount)}</p>
                            <span className={cn(
                              "text-[8px] font-black uppercase tracking-widest",
                              bill.status === 'PAID' ? "text-emerald-500" : bill.status === 'OVERDUE' ? "text-red-500" : "text-amber-500"
                            )}>{bill.status}</span>
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="p-6 rounded-3xl bg-blue-500/5 border border-dashed border-blue-500/30 mt-8">
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-2">Did you know?</p>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
                       Enabling auto-debit for full payment can improve your credit score by up to 15%.
                    </p>
                 </div>
              </div>

              {/* Main Content: Breakdown & Simulation */}
              <div className="xl:col-span-3 space-y-12">
                 <BillBreakdown 
                  period={selectedBill.period}
                  transactions={MOCK_TRANSACTIONS}
                  installments={MOCK_INSTALLMENTS}
                 />

                 <div className="space-y-8">
                    <div className="flex items-center justify-between">
                       <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Interest Simulation Tool</h2>
                       <div className="h-px flex-1 mx-6 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
                    </div>
                    <PaymentSimulation totalBill={selectedBill.totalAmount} interestRate={2.25} />
                 </div>
              </div>
           </div>
        </TabsContent>

        <TabsContent value="calendar" className="animate-in fade-in duration-500">
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
              <div className="lg:col-span-3">
                 <BillCalendar markers={MOCK_MARKERS} />
              </div>
              <div className="space-y-8">
                 <div className="rounded-[2.5rem] p-8 bg-slate-900 text-white shadow-xl shadow-slate-900/20">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Upcoming Due Dates</h4>
                    <div className="space-y-6">
                       <div className="flex gap-4">
                          <div className="h-10 w-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-900 flex-shrink-0">
                             <CalendarIcon className="h-5 w-5" />
                          </div>
                          <div>
                             <p className="text-sm font-black tracking-tight">March Statement</p>
                             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">15 March 2026</p>
                             <p className="text-xs font-black text-amber-500 mt-1">{formatRupiah(2500000)}</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="p-6 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/10">
                    <div className="flex items-center gap-3 mb-4">
                       <Zap className="h-5 w-5 text-emerald-500" />
                       <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Smart Reminder</span>
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-tight">
                       We noticed you have a high bill this month. Use the simulator to plan your payment or convert some transactions to installments.
                    </p>
                 </div>
              </div>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
