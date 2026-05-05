'use client'

import { useState } from 'react'
import { GenerateReportPanel } from '@/components/reports/generate-report-panel'
import { ReportHistory } from '@/components/reports/report-history'
import { TaxSummary } from '@/components/reports/tax-summary'
import { cn, formatRupiah } from '@/lib/utils'
import { 
  FileBarChart, 
  CheckCircle2, 
  Download,
  FileText,
  BarChart3,
  Receipt
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/lib/toast-context'

const MOCK_HISTORY = [
  {
    id: 'r1',
    title: 'Monthly Financial Report — March 2026',
    period: 'March 2026',
    generatedAt: new Date('2026-04-01T09:00:00'),
    format: 'PDF' as const,
    size: '1.4 MB',
    sections: 4,
  },
  {
    id: 'r2',
    title: 'Monthly Financial Report — February 2026',
    period: 'February 2026',
    generatedAt: new Date('2026-03-01T10:30:00'),
    format: 'PDF' as const,
    size: '1.2 MB',
    sections: 3,
  },
  {
    id: 'r3',
    title: 'Q1 2026 Spending Breakdown Export',
    period: 'Q1 2026',
    generatedAt: new Date('2026-04-05T14:00:00'),
    format: 'CSV' as const,
    size: '284 KB',
    sections: 5,
  },
  {
    id: 'r4',
    title: '2025 Annual Tax Summary',
    period: 'FY 2025',
    generatedAt: new Date('2026-01-15T08:00:00'),
    format: 'PDF' as const,
    size: '2.1 MB',
    sections: 6,
  },
]

const MOCK_TAX_CATEGORIES = [
  { name: 'Work from Home Equipment', amount: 4500000, claimable: true, claimNote: 'Professional use — up to 50% deductible' },
  { name: 'Professional Development / Courses', amount: 2800000, claimable: true, claimNote: 'Education & training deduction' },
  { name: 'Transportation (Business)', amount: 1200000, claimable: true, claimNote: 'Business-related commute only' },
  { name: 'Entertainment & Dining', amount: 3900000, claimable: false },
  { name: 'Shopping & Personal', amount: 5600000, claimable: false },
  { name: 'Subscriptions (Work Tools)', amount: 960000, claimable: true, claimNote: 'SaaS tools — fully deductible' },
]

export default function ReportsPage() {
  const { addToast } = useToast()
  const [isGenerating, setIsGenerating] = useState(false)
  const [history, setHistory] = useState(MOCK_HISTORY)

  const handleGenerate = (config: any) => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      const newReport = {
        id: `r${Date.now()}`,
        title: `${config.period} Financial Report — ${config.selectedMonth}`,
        period: config.selectedMonth,
        generatedAt: new Date(),
        format: config.format,
        size: config.format === 'PDF' ? '1.3 MB' : '245 KB',
        sections: config.sections.length,
      }
      setHistory(prev => [newReport, ...prev])
      addToast({
        type: 'success',
        title: 'Report Generated',
        description: `Your ${config.format} report for ${config.selectedMonth} is ready.`,
        duration: 4000,
      })
    }, 2000)
  }

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Reports</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Generate formal financial statements and tax summaries</p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-6">
          {[
            { label: 'Reports Generated', value: history.length },
            { label: 'PDFs', value: history.filter(r => r.format === 'PDF').length },
            { label: 'CSVs', value: history.filter(r => r.format === 'CSV').length },
          ].map((stat, idx) => (
            <div key={idx} className="text-right">
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stat.value}</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <Tabs defaultValue="generate" className="space-y-10">
        <div className="border-b border-slate-100 dark:border-slate-800/50 pb-2">
          <TabsList className="bg-transparent h-auto p-0 gap-8">
            {[
              { value: 'generate', label: 'Generate', icon: FileText },
              { value: 'history', label: 'History', icon: BarChart3 },
              { value: 'tax', label: 'Tax Summary', icon: Receipt },
            ].map(tab => {
              const Icon = tab.icon
              return (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="p-0 h-10 bg-transparent border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent rounded-none text-xs font-black uppercase tracking-widest text-slate-400 data-[state=active]:text-slate-900 dark:data-[state=active]:text-slate-100 transition-all flex items-center gap-2"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </TabsTrigger>
              )
            })}
          </TabsList>
        </div>

        <TabsContent value="generate" className="animate-in fade-in duration-500">
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
            {/* Configuration Panel */}
            <div className="xl:col-span-2">
              <GenerateReportPanel onGenerate={handleGenerate} isGenerating={isGenerating} />
            </div>

            {/* Preview Pane */}
            <div className="xl:col-span-3 space-y-6">
              <div className={cn(
                "rounded-[2.5rem] p-8 backdrop-blur-md border",
                "bg-slate-900/40 dark:bg-slate-900/40 border-slate-700/50"
              )}>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8">Report Preview</p>

                {/* Fake "report page" preview */}
                <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 shadow-xl space-y-8">
                  <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Financial Statement</h2>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Personal Credit System · April 2026</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-blue-500 flex items-center justify-center text-white">
                      <FileBarChart className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { label: 'Net Spending', value: 'Rp 9.8M', color: 'text-red-500' },
                      { label: 'Credit Used', value: '42%', color: 'text-amber-500' },
                      { label: 'Bills Paid', value: '100%', color: 'text-emerald-500' },
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                        <p className={cn("text-lg font-black tracking-tight", item.color)}>{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {['Spending Distribution By Category', 'Monthly Transaction Log', 'Installment Schedule', 'Net Worth Delta'].map((section, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{section}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/15">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Pro Tip</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">
                      Generate a PDF for official submissions and a CSV for importing into spreadsheet tools like Excel or Google Sheets. You can re-download any previous report from the History tab.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="animate-in fade-in duration-500">
          <ReportHistory reports={history} />
        </TabsContent>

        <TabsContent value="tax" className="animate-in fade-in duration-500">
          <TaxSummary
            year={2025}
            totalAnnualSpend={19960000}
            categories={MOCK_TAX_CATEGORIES}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
