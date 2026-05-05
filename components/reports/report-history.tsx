'use client'

import { cn, formatRupiah } from '@/lib/utils'
import { FileText, FileSpreadsheet, Download, Clock, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ReportRecord {
  id: string
  title: string
  period: string
  generatedAt: Date
  format: 'PDF' | 'CSV'
  size: string
  sections: number
}

interface ReportHistoryProps {
  reports: ReportRecord[]
}

export function ReportHistory({ reports }: ReportHistoryProps) {
  return (
    <div className={cn(
      "rounded-[2.5rem] p-8 backdrop-blur-md border transition-all duration-300",
      "bg-slate-900/40 dark:bg-slate-900/40 border-slate-700/50"
    )}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Report History</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{reports.length} Reports Generated</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {reports.map((report) => {
          const FormatIcon = report.format === 'PDF' ? FileText : FileSpreadsheet
          return (
            <div
              key={report.id}
              className="flex items-center gap-4 p-5 rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div className={cn(
                "h-12 w-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg",
                report.format === 'PDF'
                  ? "bg-red-500/10 text-red-500"
                  : "bg-emerald-500/10 text-emerald-500"
              )}>
                <FormatIcon className="h-6 w-6" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight truncate">{report.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{report.period}</span>
                  <span className="text-[9px] text-slate-400">·</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                    {report.generatedAt.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="text-[9px] text-slate-400">·</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{report.size}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={cn(
                  "px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border",
                  report.format === 'PDF'
                    ? "text-red-500 bg-red-500/10 border-red-500/20"
                    : "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
                )}>
                  {report.format}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-9 w-9 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:text-blue-500 group-hover:bg-blue-500/10"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
