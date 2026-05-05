'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import {
  FileText,
  Download,
  Calendar,
  FileSpreadsheet,
  Loader2,
  CheckCircle2,
  ChevronDown,
  BarChart3,
  TrendingDown,
  Wallet
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type Period = 'Monthly' | 'Quarterly' | 'Annual'
type Format = 'PDF' | 'CSV'

const PERIOD_OPTIONS: Period[] = ['Monthly', 'Quarterly', 'Annual']
const FORMAT_OPTIONS: { label: string; value: Format; icon: any; desc: string }[] = [
  { label: 'PDF', value: 'PDF', icon: FileText, desc: 'Printable formal report' },
  { label: 'CSV', value: 'CSV', icon: FileSpreadsheet, desc: 'Spreadsheet data export' },
]

const REPORT_SECTIONS = [
  { id: 'summary', label: 'Financial Summary', desc: 'Net worth, balances, credit utilization' },
  { id: 'spending', label: 'Spending Breakdown', desc: 'Category and merchant analysis' },
  { id: 'networth', label: 'Net Worth Change', desc: 'Monthly delta and trend' },
  { id: 'installments', label: 'Installment Schedule', desc: 'All active and completed plans' },
  { id: 'bills', label: 'Bill History', desc: 'Statement records for the period' },
]

interface GenerateReportPanelProps {
  onGenerate: (config: any) => void
  isGenerating: boolean
}

export function GenerateReportPanel({ onGenerate, isGenerating }: GenerateReportPanelProps) {
  const [period, setPeriod] = useState<Period>('Monthly')
  const [format, setFormat] = useState<Format>('PDF')
  const [selectedMonth, setSelectedMonth] = useState('April 2026')
  const [sections, setSections] = useState<string[]>(['summary', 'spending', 'networth'])

  const toggleSection = (id: string) => {
    setSections(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800"
    )}>
      <div className="flex items-center gap-4 mb-10">
        <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Generate Report</h3>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Configure your financial export</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Period */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Report Period</label>
          <div className="grid grid-cols-3 gap-3">
            {PERIOD_OPTIONS.map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "h-12 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all",
                  period === p
                    ? "border-blue-500 bg-blue-500/10 text-blue-500"
                    : "border-slate-100 dark:border-slate-800 text-slate-500 hover:border-slate-200 dark:hover:border-slate-700"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Month/Quarter/Year Picker */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Period</label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full h-12 rounded-2xl justify-between border-slate-200 dark:border-slate-800 font-black text-sm">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  {selectedMonth}
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 rounded-2xl border-slate-200 dark:border-slate-800">
              {['April 2026', 'March 2026', 'February 2026', 'January 2026', 'Q1 2026', '2025 Annual'].map(m => (
                <DropdownMenuItem
                  key={m}
                  onClick={() => setSelectedMonth(m)}
                  className="text-xs font-black uppercase tracking-widest rounded-xl"
                >
                  {m}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Format */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Export Format</label>
          <div className="grid grid-cols-2 gap-4">
            {FORMAT_OPTIONS.map(f => {
              const Icon = f.icon
              return (
                <button
                  key={f.value}
                  onClick={() => setFormat(f.value)}
                  className={cn(
                    "p-5 rounded-2xl border-2 text-left transition-all group",
                    format === f.value
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                  )}
                >
                  <Icon className={cn("h-6 w-6 mb-3 transition-colors", format === f.value ? "text-blue-500" : "text-slate-400 group-hover:text-slate-600")} />
                  <p className={cn("font-black text-sm uppercase tracking-widest", format === f.value ? "text-blue-500" : "text-slate-900 dark:text-slate-100")}>{f.label}</p>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{f.desc}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Include Sections</label>
          <div className="space-y-2">
            {REPORT_SECTIONS.map(s => (
              <label
                key={s.id}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all",
                  sections.includes(s.id)
                    ? "border-blue-500/30 bg-blue-500/5"
                    : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                )}
              >
                <div className={cn(
                  "h-5 w-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all",
                  sections.includes(s.id) ? "bg-blue-500 border-blue-500" : "border-slate-300 dark:border-slate-600"
                )}>
                  {sections.includes(s.id) && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                </div>
                <input type="checkbox" className="sr-only" checked={sections.includes(s.id)} onChange={() => toggleSection(s.id)} />
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">{s.label}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{s.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <Button
          onClick={() => onGenerate({ period, format, selectedMonth, sections })}
          disabled={isGenerating || sections.length === 0}
          className="w-full h-14 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-500/20 disabled:opacity-50"
        >
          {isGenerating ? (
            <span className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating Report...
            </span>
          ) : (
            <span className="flex items-center gap-3">
              <Download className="h-5 w-5" />
              Generate & Download {format}
            </span>
          )}
        </Button>
      </div>
    </div>
  )
}
