'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Bot, MessageSquare, Mail, Phone, Clock, Bell, AlarmClock, ChevronRight } from 'lucide-react'

type BotMode = 'friendly' | 'strict' | 'aggressive'
type Channel = 'in-app' | 'sms' | 'email'

export function BotPreferencesSection() {
  const [botMode, setBotMode] = useState<BotMode>('friendly')
  const [channels, setChannels] = useState<Channel[]>(['in-app', 'email'])
  const [quietStart, setQuietStart] = useState(22)
  const [quietEnd, setQuietEnd] = useState(7)
  const [reminders, setReminders] = useState({ d7: true, d3: true, d1: true, overdue: true })

  const toggleChannel = (c: Channel) => {
    setChannels(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }

  const MODES: { value: BotMode; label: string; desc: string; color: string }[] = [
    { value: 'friendly', label: 'Friendly', desc: 'Gentle reminders, positive tone', color: 'border-emerald-500 bg-emerald-500/10 text-emerald-500' },
    { value: 'strict', label: 'Strict', desc: 'Clear, direct, no-nonsense', color: 'border-amber-500 bg-amber-500/10 text-amber-500' },
    { value: 'aggressive', label: 'Aggressive', desc: 'Urgent alerts, maximum pressure', color: 'border-red-500 bg-red-500/10 text-red-500' },
  ]

  const CHANNELS: { value: Channel; label: string; icon: any }[] = [
    { value: 'in-app', label: 'In-App', icon: MessageSquare },
    { value: 'sms', label: 'SMS', icon: Phone },
    { value: 'email', label: 'Email', icon: Mail },
  ]

  return (
    <div className="space-y-10">
      {/* Bot Mode */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Bot className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Bot Personality</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MODES.map(m => (
            <button key={m.value} onClick={() => setBotMode(m.value)}
              className={cn(
                "p-6 rounded-2xl border-2 text-left transition-all",
                botMode === m.value ? m.color : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
              )}
            >
              <p className={cn("font-black text-sm uppercase tracking-widest", botMode === m.value ? '' : 'text-slate-900 dark:text-slate-100')}>{m.label}</p>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Channels */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Delivery Channels</h4>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {CHANNELS.map(ch => {
            const Icon = ch.icon
            const active = channels.includes(ch.value)
            return (
              <button key={ch.value} onClick={() => toggleChannel(ch.value)}
                className={cn(
                  "p-5 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all",
                  active ? "border-blue-500 bg-blue-500/10 text-blue-500" : "border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200"
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-[10px] font-black uppercase tracking-widest">{ch.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Quiet Hours</h4>
        </div>
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-6">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            No reminders will be sent between <span className="text-slate-900 dark:text-slate-100 font-black">{String(quietStart).padStart(2,'0')}:00</span> and <span className="text-slate-900 dark:text-slate-100 font-black">{String(quietEnd).padStart(2,'0')}:00</span>
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quiet From</Label>
              <Slider value={[quietStart]} min={18} max={23} step={1} onValueChange={v => setQuietStart(v[0])} />
              <p className="text-sm font-black text-slate-900 dark:text-slate-100">{String(quietStart).padStart(2,'0')}:00</p>
            </div>
            <div className="space-y-3">
              <Label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quiet Until</Label>
              <Slider value={[quietEnd]} min={5} max={10} step={1} onValueChange={v => setQuietEnd(v[0])} />
              <p className="text-sm font-black text-slate-900 dark:text-slate-100">{String(quietEnd).padStart(2,'0')}:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Escalation */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <AlarmClock className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Escalation Timing</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {([
            { key: 'd7', label: 'H-7', desc: '7 days before due' },
            { key: 'd3', label: 'H-3', desc: '3 days before due' },
            { key: 'd1', label: 'H-1', desc: '1 day before due' },
            { key: 'overdue', label: 'H+1', desc: '1 day after overdue' },
          ] as const).map(r => (
            <div key={r.key} className={cn(
              "p-5 rounded-2xl border-2 transition-all",
              reminders[r.key] ? "border-amber-500 bg-amber-500/10" : "border-slate-100 dark:border-slate-800"
            )}>
              <div className="flex items-center justify-between mb-3">
                <span className={cn("text-sm font-black uppercase tracking-widest", reminders[r.key] ? "text-amber-500" : "text-slate-900 dark:text-slate-100")}>{r.label}</span>
                <Switch checked={reminders[r.key]} onCheckedChange={v => setReminders(prev => ({ ...prev, [r.key]: v }))} />
              </div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Button className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20">
        Save Bot Preferences
      </Button>
    </div>
  )
}
