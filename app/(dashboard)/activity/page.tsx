'use client'

import { useState, useMemo } from 'react'
import { cn, formatRupiah, formatDate } from '@/lib/utils'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Bot,
  Shield,
  LogIn,
  Settings,
  Plus,
  Trash2,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Search,
  Download,
  Calendar,
  ChevronDown,
  X,
  SlidersHorizontal,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu'

// ── Types ──────────────────────────────────────────────────────
type ActivityType = 'TRANSACTION' | 'PAYMENT' | 'BOT' | 'SYSTEM' | 'LOGIN'

interface ActivityEntry {
  id: string
  type: ActivityType
  title: string
  description: string
  amount?: number
  timestamp: Date
  account?: string
  status: 'SUCCESS' | 'FAILED' | 'PENDING' | 'INFO'
  metadata?: Record<string, string>
}

// ── Mock Data ───────────────────────────────────────────────────
const MOCK_ACTIVITIES: ActivityEntry[] = [
  // Today
  { id: 'a1', type: 'LOGIN', title: 'Login Successful', description: 'Signed in from Jakarta, ID · Chrome on macOS', timestamp: new Date(Date.now() - 10 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a2', type: 'TRANSACTION', title: 'Purchase — Tokopedia', description: 'Electronics category · MacBook Accessories', amount: -1250000, timestamp: new Date(Date.now() - 45 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a3', type: 'BOT', title: 'Reminder Sent', description: 'H-3 friendly reminder sent via WhatsApp to +62 812xxx', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), status: 'SUCCESS' },
  { id: 'a4', type: 'SYSTEM', title: 'Balance Updated', description: 'Credit pool auto top-up triggered · BCA → Pool', amount: 2000000, timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), account: 'Credit Pool', status: 'SUCCESS' },
  { id: 'a5', type: 'TRANSACTION', title: 'Purchase — Grab Food', description: 'Food & Beverage category · Dinner', amount: -87500, timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), account: 'GoPay', status: 'SUCCESS' },
  // Yesterday
  { id: 'a6', type: 'PAYMENT', title: 'Bill Payment — March 2026', description: 'Full payment settled for March 2026 statement', amount: -2500000, timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a7', type: 'BOT', title: 'Escalation Triggered', description: 'H-1 strict mode reminder sent via Email & SMS', timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000), status: 'SUCCESS' },
  { id: 'a8', type: 'TRANSACTION', title: 'Purchase — Netflix', description: 'Subscriptions · Monthly renewal', amount: -186000, timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000), account: 'GoPay', status: 'SUCCESS' },
  { id: 'a9', type: 'SYSTEM', title: 'Account Added', description: 'Bank Jago connected and verified', timestamp: new Date(Date.now() - 32 * 60 * 60 * 1000), account: 'Bank Jago', status: 'SUCCESS' },
  { id: 'a10', type: 'LOGIN', title: 'Login Attempt Failed', description: 'Incorrect password · Jakarta, ID · Mobile Safari', timestamp: new Date(Date.now() - 33 * 60 * 60 * 1000), status: 'FAILED' },
  // 2 days ago
  { id: 'a11', type: 'TRANSACTION', title: 'Purchase — IKEA', description: 'Shopping · Desk Lamp and Cable Management', amount: -459000, timestamp: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a12', type: 'PAYMENT', title: 'Installment Payment — MacBook Pro', description: 'Month 3/12 · MacBook Pro 14" installment settled', amount: -2050000, timestamp: new Date(Date.now() - 2.7 * 24 * 60 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a13', type: 'SYSTEM', title: 'Budget Limit Updated', description: 'Entertainment limit changed from Rp 1M to Rp 1.5M', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), status: 'INFO' },
  { id: 'a14', type: 'BOT', title: 'Bot Mode Changed', description: 'Mode updated: FRIENDLY → PROFESSIONAL by user', timestamp: new Date(Date.now() - 3.2 * 24 * 60 * 60 * 1000), status: 'INFO' },
  { id: 'a15', type: 'TRANSACTION', title: 'Refund — Shopee', description: 'Return processed · Refund to GoPay Wallet', amount: 350000, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), account: 'GoPay', status: 'SUCCESS' },
  { id: 'a16', type: 'SYSTEM', title: 'Report Generated', description: 'Monthly PDF report for March 2026 created', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), status: 'SUCCESS' },
  { id: 'a17', type: 'TRANSACTION', title: 'Purchase — Pertamina', description: 'Transport · Fuel top-up Pertalite', amount: -350000, timestamp: new Date(Date.now() - 5.5 * 24 * 60 * 60 * 1000), account: 'BCA Main', status: 'SUCCESS' },
  { id: 'a18', type: 'BOT', title: 'Limit Freeze Executed', description: 'Account limit frozen after 7 days overdue · awaiting payment', timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), status: 'FAILED' },
  { id: 'a19', type: 'PAYMENT', title: 'Partial Payment', description: 'Rp 1.000.000 of Rp 2.500.000 · Remaining balance carried over', amount: -1000000, timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), account: 'Bank Jago', status: 'PENDING' },
  { id: 'a20', type: 'LOGIN', title: 'Login Successful', description: 'Signed in from Jakarta, ID · Firefox on Android', timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), status: 'SUCCESS' },
]

// ── Icon Map ─────────────────────────────────────────────────────
const TYPE_CONFIG: Record<ActivityType, { icon: any; color: string; bg: string; label: string }> = {
  TRANSACTION: { icon: CreditCard, color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Transaction' },
  PAYMENT: { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10', label: 'Payment' },
  BOT: { icon: Bot, color: 'text-purple-500', bg: 'bg-purple-500/10', label: 'Bot' },
  SYSTEM: { icon: Settings, color: 'text-amber-500', bg: 'bg-amber-500/10', label: 'System' },
  LOGIN: { icon: LogIn, color: 'text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', label: 'Login' },
}

const STATUS_CONFIG = {
  SUCCESS: { label: 'Success', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
  FAILED: { label: 'Failed', color: 'text-red-500 bg-red-500/10 border-red-500/20' },
  PENDING: { label: 'Pending', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
  INFO: { label: 'Info', color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' },
}

// ── Helpers ───────────────────────────────────────────────────────
function groupByDate(entries: ActivityEntry[]) {
  const groups: Record<string, ActivityEntry[]> = {}
  const now = new Date()
  const todayStr = now.toDateString()
  const yesterdayStr = new Date(now.getTime() - 86400000).toDateString()

  entries.forEach(e => {
    const ds = e.timestamp.toDateString()
    const label = ds === todayStr ? 'Today' : ds === yesterdayStr ? 'Yesterday' : e.timestamp.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    if (!groups[label]) groups[label] = []
    groups[label].push(e)
  })
  return groups
}

function timeAgo(date: Date) {
  const diff = Date.now() - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
}

const ACCOUNTS = ['All Accounts', 'BCA Main', 'GoPay', 'Bank Jago', 'Credit Pool']

// ── Component ─────────────────────────────────────────────────────
export default function ActivityPage() {
  const [search, setSearch] = useState('')
  const [activeTypes, setActiveTypes] = useState<Set<ActivityType>>(new Set())
  const [activeAccount, setActiveAccount] = useState('All Accounts')
  const [activeStatus, setActiveStatus] = useState<string>('All')

  const toggleType = (t: ActivityType) => {
    setActiveTypes(prev => {
      const next = new Set(prev)
      next.has(t) ? next.delete(t) : next.add(t)
      return next
    })
  }

  const filtered = useMemo(() => {
    return MOCK_ACTIVITIES.filter(a => {
      if (activeTypes.size > 0 && !activeTypes.has(a.type)) return false
      if (activeAccount !== 'All Accounts' && a.account !== activeAccount) return false
      if (activeStatus !== 'All' && a.status !== activeStatus) return false
      if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.description.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [activeTypes, activeAccount, activeStatus, search])

  const grouped = useMemo(() => groupByDate(filtered), [filtered])
  const activeFiltersCount = activeTypes.size + (activeAccount !== 'All Accounts' ? 1 : 0) + (activeStatus !== 'All' ? 1 : 0)

  const clearFilters = () => {
    setActiveTypes(new Set())
    setActiveAccount('All Accounts')
    setActiveStatus('All')
    setSearch('')
  }

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Activity Log</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Complete audit trail — all actions, all accounts</p>
        </div>
        <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest px-6 self-start md:self-auto">
          <Download className="h-4 w-4 mr-2" />
          Export Log
        </Button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {([
          { type: 'TRANSACTION', count: MOCK_ACTIVITIES.filter(a => a.type === 'TRANSACTION').length },
          { type: 'PAYMENT', count: MOCK_ACTIVITIES.filter(a => a.type === 'PAYMENT').length },
          { type: 'BOT', count: MOCK_ACTIVITIES.filter(a => a.type === 'BOT').length },
          { type: 'SYSTEM', count: MOCK_ACTIVITIES.filter(a => a.type === 'SYSTEM').length },
          { type: 'LOGIN', count: MOCK_ACTIVITIES.filter(a => a.type === 'LOGIN').length },
        ] as { type: ActivityType; count: number }[]).map(stat => {
          const cfg = TYPE_CONFIG[stat.type]
          const Icon = cfg.icon
          const isActive = activeTypes.has(stat.type)
          return (
            <button key={stat.type} onClick={() => toggleType(stat.type)}
              className={cn(
                "p-4 rounded-2xl border-2 transition-all flex items-center gap-3",
                isActive ? `${cfg.bg} border-current ${cfg.color}` : "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
              )}
            >
              <div className={cn("h-9 w-9 rounded-xl flex items-center justify-center", isActive ? `${cfg.bg}` : "bg-slate-50 dark:bg-slate-800")}>
                <Icon className={cn("h-4 w-4", isActive ? cfg.color : "text-slate-400")} />
              </div>
              <div className="text-left">
                <p className={cn("text-[8px] font-black uppercase tracking-widest", isActive ? cfg.color : "text-slate-400")}>{cfg.label}</p>
                <p className={cn("text-xl font-black", isActive ? cfg.color : "text-slate-900 dark:text-slate-100")}>{stat.count}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search activities..."
            className="h-12 pl-12 rounded-2xl bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 font-black text-sm"
          />
        </div>

        {/* Account Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className={cn(
              "h-12 rounded-xl font-black text-[10px] uppercase tracking-widest px-5",
              activeAccount !== 'All Accounts' ? "border-blue-500 text-blue-500 bg-blue-500/10" : "border-slate-200 dark:border-slate-700"
            )}>
              <CreditCard className="h-3.5 w-3.5 mr-2" />
              {activeAccount}
              <ChevronDown className="h-3.5 w-3.5 ml-2 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-2xl border-slate-200 dark:border-slate-800 w-48">
            {ACCOUNTS.map(acc => (
              <DropdownMenuItem key={acc} onClick={() => setActiveAccount(acc)}
                className={cn("text-[10px] font-black uppercase tracking-widest rounded-xl", activeAccount === acc ? "text-blue-500" : "")}
              >
                {acc}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Status Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className={cn(
              "h-12 rounded-xl font-black text-[10px] uppercase tracking-widest px-5",
              activeStatus !== 'All' ? "border-blue-500 text-blue-500 bg-blue-500/10" : "border-slate-200 dark:border-slate-700"
            )}>
              <SlidersHorizontal className="h-3.5 w-3.5 mr-2" />
              {activeStatus === 'All' ? 'All Status' : activeStatus}
              <ChevronDown className="h-3.5 w-3.5 ml-2 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-2xl border-slate-200 dark:border-slate-800">
            {['All', 'SUCCESS', 'FAILED', 'PENDING', 'INFO'].map(s => (
              <DropdownMenuItem key={s} onClick={() => setActiveStatus(s)}
                className={cn("text-[10px] font-black uppercase tracking-widest rounded-xl", activeStatus === s ? "text-blue-500" : "")}
              >
                {s}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <Button variant="ghost" onClick={clearFilters}
            className="h-12 rounded-xl text-red-500 hover:bg-red-500/10 font-black text-[10px] uppercase tracking-widest px-5"
          >
            <X className="h-3.5 w-3.5 mr-2" />
            Clear ({activeFiltersCount})
          </Button>
        )}

        <div className="ml-auto">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{filtered.length} entries</p>
        </div>
      </div>

      {/* Timeline */}
      {Object.keys(grouped).length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
            <Search className="h-8 w-8" />
          </div>
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">No activities match your filters</p>
          <Button variant="ghost" onClick={clearFilters} className="text-blue-500 font-black text-[10px] uppercase tracking-widest">Clear Filters</Button>
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(grouped).map(([dateLabel, entries]) => (
            <div key={dateLabel}>
              {/* Date Header */}
              <div className="flex items-center gap-4 mb-6 sticky top-0 z-10 py-3 -mx-4 px-4 backdrop-blur-lg bg-slate-50/80 dark:bg-slate-950/80">
                <div className="h-8 w-8 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-slate-500" />
                </div>
                <h2 className="text-[11px] font-black text-slate-900 dark:text-slate-100 uppercase tracking-[0.2em]">{dateLabel}</h2>
                <div className="h-px flex-1 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{entries.length} events</span>
              </div>

              {/* Entries */}
              <div className="relative space-y-2 pl-6">
                {/* Vertical Line */}
                <div className="absolute left-3.5 top-0 bottom-0 w-px bg-gradient-to-b from-slate-200 dark:from-slate-800 via-slate-200 dark:via-slate-800 to-transparent" />

                {entries.map((entry, idx) => {
                  const cfg = TYPE_CONFIG[entry.type]
                  const statusCfg = STATUS_CONFIG[entry.status]
                  const Icon = cfg.icon

                  return (
                    <div key={entry.id} className="relative flex items-start gap-4 group">
                      {/* Dot */}
                      <div className={cn(
                        "absolute -left-6 top-4 h-5 w-5 rounded-full border-2 border-white dark:border-slate-950 flex items-center justify-center z-10 transition-transform group-hover:scale-110",
                        entry.status === 'FAILED' ? "bg-red-500" :
                        entry.status === 'PENDING' ? "bg-amber-500" :
                        cfg.bg,
                        cfg.color
                      )}>
                        <div className="h-2 w-2 rounded-full bg-current" />
                      </div>

                      {/* Card */}
                      <div className={cn(
                        "flex-1 p-5 rounded-2xl border transition-all duration-200",
                        "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800",
                        "hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md",
                        entry.status === 'FAILED' && "border-red-500/20 bg-red-500/[0.02]"
                      )}>
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0", cfg.bg)}>
                            <Icon className={cn("h-5 w-5", cfg.color)} />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">{entry.title}</p>
                              <span className={cn("text-[8px] font-black px-2 py-0.5 rounded-lg border uppercase tracking-widest", statusCfg.color)}>
                                {statusCfg.label}
                              </span>
                              <span className={cn("text-[8px] font-black px-2 py-0.5 rounded-lg border uppercase tracking-widest", cfg.color, cfg.bg, "border-current/20")}>
                                {cfg.label}
                              </span>
                            </div>
                            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-tight leading-relaxed">{entry.description}</p>

                            {/* Footer */}
                            <div className="flex flex-wrap items-center gap-4 mt-3">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{timeAgo(entry.timestamp)}</span>
                              {entry.account && (
                                <>
                                  <span className="text-slate-300 dark:text-slate-700">·</span>
                                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{entry.account}</span>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Amount */}
                          {entry.amount !== undefined && (
                            <div className="text-right flex-shrink-0">
                              <p className={cn(
                                "text-sm font-black tabular-nums tracking-tight",
                                entry.amount < 0 ? "text-red-500" : "text-emerald-500"
                              )}>
                                {entry.amount > 0 ? '+' : ''}{formatRupiah(Math.abs(entry.amount))}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
