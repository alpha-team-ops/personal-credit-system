'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import {
  Bot,
  Globe,
  MessageSquare,
  Clock,
  RefreshCw,
  Zap,
  AlertTriangle,
  ShieldOff,
  Send,
  CheckCircle2,
  Loader2,
  ChevronDown,
  Smile,
  Briefcase,
  ShieldCheck,
  Siren
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useToast } from '@/lib/toast-context'

type BotMode = 'FRIENDLY' | 'PROFESSIONAL' | 'STRICT' | 'AGGRESSIVE'
type Language = 'id' | 'en'

interface EscalationRule {
  stage: string
  label: string
  mode: BotMode
  desc: string
  color: string
  includeFreeze?: boolean
}

const MODES: { value: BotMode; label: string; icon: any; desc: string; color: string }[] = [
  { value: 'FRIENDLY', label: 'Friendly', icon: Smile, desc: 'Warm, conversational tone', color: 'border-emerald-500 bg-emerald-500/10 text-emerald-500' },
  { value: 'PROFESSIONAL', label: 'Professional', icon: Briefcase, desc: 'Neutral, business-like', color: 'border-blue-500 bg-blue-500/10 text-blue-500' },
  { value: 'STRICT', label: 'Strict', icon: ShieldCheck, desc: 'Firm, direct language', color: 'border-amber-500 bg-amber-500/10 text-amber-500' },
  { value: 'AGGRESSIVE', label: 'Aggressive', icon: Siren, desc: 'Urgent, hard pressure', color: 'border-red-500 bg-red-500/10 text-red-500' },
]

const DEFAULT_ESCALATION: EscalationRule[] = [
  { stage: 'H-7', label: '7 Days Before Due', mode: 'FRIENDLY', desc: 'Gentle early reminder', color: 'emerald' },
  { stage: 'H-3', label: '3 Days Before Due', mode: 'PROFESSIONAL', desc: 'Clear payment notice', color: 'blue' },
  { stage: 'H-1', label: '1 Day Before Due', mode: 'STRICT', desc: 'Urgent reminder', color: 'amber' },
  { stage: 'H+1', label: '1 Day Overdue', mode: 'AGGRESSIVE', desc: 'Demand payment now', color: 'red' },
  { stage: 'H+7', label: '7 Days Overdue', mode: 'AGGRESSIVE', desc: 'Final warning + freeze', color: 'red', includeFreeze: true },
]

const MODE_COLOR_MAP: Record<BotMode, string> = {
  FRIENDLY: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
  PROFESSIONAL: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  STRICT: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
  AGGRESSIVE: 'text-red-500 bg-red-500/10 border-red-500/20',
}

const DEFAULT_TEMPLATES: Record<BotMode, string> = {
  FRIENDLY: 'Hei {nama}! 👋 Sekedar mengingatkan, tagihan {periode} kamu sebesar {jumlah} jatuh tempo pada {tanggal}. Kalau ada pertanyaan, aku siap bantu!',
  PROFESSIONAL: 'Kepada {nama}, kami menginformasikan bahwa tagihan periode {periode} sebesar {jumlah} akan jatuh tempo pada {tanggal}. Harap segera lakukan pembayaran.',
  STRICT: '{nama}, ini adalah pengingat PENTING. Tagihan {periode} sebesar {jumlah} HARUS dibayar sebelum {tanggal}. Keterlambatan akan dikenakan denda.',
  AGGRESSIVE: '⚠️ PERHATIAN {nama}. Tagihan {periode} senilai {jumlah} SUDAH JATUH TEMPO. Segera bayar atau akun Anda akan dibekukan dan dikenakan penalti harian.',
}

export default function BotSettingsPage() {
  const { addToast } = useToast()
  const [defaultMode, setDefaultMode] = useState<BotMode>('FRIENDLY')
  const [language, setLanguage] = useState<Language>('id')
  const [templates, setTemplates] = useState(DEFAULT_TEMPLATES)
  const [activeTemplateMode, setActiveTemplateMode] = useState<BotMode>('FRIENDLY')
  const [sendHour, setSendHour] = useState(9)
  const [frequency, setFrequency] = useState('daily')
  const [escalation, setEscalation] = useState<EscalationRule[]>(DEFAULT_ESCALATION)
  const [testChannel, setTestChannel] = useState<'email' | 'sms' | 'whatsapp'>('email')
  const [testTarget, setTestTarget] = useState('')
  const [isTesting, setIsTesting] = useState(false)

  const updateEscalationMode = (idx: number, mode: BotMode) => {
    setEscalation(prev => prev.map((r, i) => i === idx ? { ...r, mode } : r))
  }

  const handleTest = () => {
    if (!testTarget) return
    setIsTesting(true)
    setTimeout(() => {
      setIsTesting(false)
      addToast({ type: 'success', title: 'Test message sent!', description: `A ${defaultMode} reminder was sent to ${testTarget} via ${testChannel}.`, duration: 4000 })
    }, 2000)
  }

  const handleSave = () => {
    addToast({ type: 'success', title: 'Bot configuration saved', duration: 3000 })
  }

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">Bot Configuration</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">Personality, schedule, escalation rules, and test runner</p>
        </div>
        <Button onClick={handleSave} className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20 self-start md:self-auto">
          Save All Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Left col: Personality + Language + Schedule */}
        <div className="xl:col-span-2 space-y-10">

          {/* Personality */}
          <div className={cn("rounded-[2.5rem] p-8 border", "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800")}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Personality Settings</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Default mode and language</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Mode Grid */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Default Bot Mode</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {MODES.map(m => {
                    const Icon = m.icon
                    const isActive = defaultMode === m.value
                    return (
                      <button key={m.value} onClick={() => setDefaultMode(m.value)}
                        className={cn(
                          "p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all",
                          isActive ? m.color : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200 dark:hover:border-slate-700"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-[9px] font-black uppercase tracking-widest">{m.label}</span>
                        <span className={cn("text-[8px] font-bold text-center leading-tight", isActive ? '' : 'text-slate-400')}>{m.desc}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Language */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Bot Language</Label>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: 'id' as Language, label: '🇮🇩 Bahasa Indonesia' },
                    { value: 'en' as Language, label: '🇺🇸 English' },
                  ]).map(l => (
                    <button key={l.value} onClick={() => setLanguage(l.value)}
                      className={cn(
                        "h-12 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all",
                        language === l.value ? "border-blue-500 bg-blue-500/10 text-blue-500" : "border-slate-100 dark:border-slate-800 text-slate-500 hover:border-slate-200"
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message Templates */}
          <div className={cn("rounded-[2.5rem] p-8 border", "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800")}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Message Templates</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Customize per-mode message content</p>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {MODES.map(m => (
                <button key={m.value} onClick={() => setActiveTemplateMode(m.value)}
                  className={cn(
                    "px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all",
                    activeTemplateMode === m.value ? MODE_COLOR_MAP[m.value] : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <Textarea
                value={templates[activeTemplateMode]}
                onChange={e => setTemplates(prev => ({ ...prev, [activeTemplateMode]: e.target.value }))}
                rows={5}
                className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-mono text-xs resize-none"
              />
              <div className="flex flex-wrap gap-2">
                {['{nama}', '{periode}', '{jumlah}', '{tanggal}', '{denda}'].map(tag => (
                  <button key={tag} onClick={() => setTemplates(prev => ({
                    ...prev,
                    [activeTemplateMode]: prev[activeTemplateMode] + ' ' + tag
                  }))}
                    className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 text-[9px] font-black uppercase tracking-widest hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Click tags to insert variables into the template</p>
            </div>
          </div>

          {/* Schedule */}
          <div className={cn("rounded-[2.5rem] p-8 border", "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800")}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Send Schedule</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Time and frequency configuration</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Send Time</Label>
                <Slider value={[sendHour]} min={6} max={21} step={1} onValueChange={v => setSendHour(v[0])} />
                <p className="text-2xl font-black text-slate-900 dark:text-slate-100 tabular-nums">
                  {String(sendHour).padStart(2, '0')}:00
                  <span className="text-sm text-slate-500 ml-2">{sendHour < 12 ? 'AM' : 'PM'}</span>
                </p>
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Frequency</Label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { value: 'daily', label: 'Once Daily' },
                    { value: '2x', label: 'Twice Daily (9AM + 7PM)' },
                    { value: 'smart', label: 'Smart (escalation-based)' },
                  ].map(f => (
                    <button key={f.value} onClick={() => setFrequency(f.value)}
                      className={cn(
                        "h-12 rounded-xl border-2 text-left px-5 font-black text-[10px] uppercase tracking-widest transition-all",
                        frequency === f.value ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-slate-100 dark:border-slate-800 text-slate-500 hover:border-slate-200"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right col: Escalation + Test */}
        <div className="space-y-10">
          {/* Escalation Rules */}
          <div className={cn("rounded-[2.5rem] p-8 border", "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm")}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-10 w-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">Escalation Rules</h3>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Per-stage bot behavior</p>
              </div>
            </div>

            <div className="space-y-3">
              {escalation.map((rule, idx) => (
                <div key={rule.stage} className="flex items-center gap-3 group">
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={cn(
                      "h-8 w-8 rounded-xl flex items-center justify-center text-[9px] font-black",
                      rule.color === 'emerald' ? "bg-emerald-500/20 text-emerald-400" :
                      rule.color === 'blue' ? "bg-blue-500/20 text-blue-400" :
                      rule.color === 'amber' ? "bg-amber-500/20 text-amber-400" :
                      "bg-red-500/20 text-red-400"
                    )}>
                      {rule.stage}
                    </div>
                    {idx < escalation.length - 1 && (
                      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mt-1" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest truncate">{rule.label}</p>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className={cn(
                            "px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border transition-all flex-shrink-0",
                            MODE_COLOR_MAP[rule.mode]
                          )}>
                            {rule.mode} <ChevronDown className="inline h-2.5 w-2.5 ml-0.5" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                          {MODES.map(m => (
                            <DropdownMenuItem key={m.value} onClick={() => updateEscalationMode(idx, m.value)}
                              className="text-[9px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 focus:bg-slate-100 dark:focus:bg-slate-800"
                            >
                              {m.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    {rule.includeFreeze && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <ShieldOff className="h-3 w-3 text-red-400" />
                        <span className="text-[8px] font-black text-red-400 uppercase tracking-widest">Includes Limit Freeze</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Bot */}
          <div className={cn("rounded-[2.5rem] p-8 border", "bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800")}>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Test Bot</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Send a live test reminder</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Channel */}
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Test Channel</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(['email', 'sms', 'whatsapp'] as const).map(ch => (
                    <button key={ch} onClick={() => setTestChannel(ch)}
                      className={cn(
                        "h-10 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all",
                        testChannel === ch ? "border-purple-500 bg-purple-500/10 text-purple-500" : "border-slate-200 dark:border-slate-700 text-slate-500"
                      )}
                    >
                      {ch === 'whatsapp' ? 'WA' : ch}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  {testChannel === 'email' ? 'Email Address' : 'Phone Number'}
                </Label>
                <Input
                  value={testTarget}
                  onChange={e => setTestTarget(e.target.value)}
                  placeholder={testChannel === 'email' ? 'you@example.com' : '+62 812 xxx xxxx'}
                  className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Preview Message ({defaultMode})</p>
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                  {templates[defaultMode]
                    .replace('{nama}', 'Arif')
                    .replace('{periode}', 'Maret 2026')
                    .replace('{jumlah}', 'Rp 2.500.000')
                    .replace('{tanggal}', '15 Maret 2026')
                    .replace('{denda}', 'Rp 50.000/hari')}
                </p>
              </div>

              <Button
                onClick={handleTest}
                disabled={isTesting || !testTarget}
                className="w-full h-14 rounded-2xl bg-purple-500 hover:bg-purple-600 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-purple-500/20 disabled:opacity-50"
              >
                {isTesting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending test...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Send Test Reminder
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
