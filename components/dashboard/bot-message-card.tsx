'use client'

import { Button } from '@/components/ui/button'
import { cn, formatRelativeTime } from '@/lib/utils'
import { Bot, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { getCardClasses } from '@/lib/design-tokens'

interface BotMessageCardProps {
  mode?: string;
  message?: string;
  lastReminder?: Date;
  remindersSent?: number;
  nextScheduled?: string;
}

export function BotMessageCard({
  mode = 'FRIENDLY',
  message = "Your bill is due in 12 days. Please prepare funds.",
  lastReminder = new Date(Date.now() - 2 * 60 * 60 * 1000),
  remindersSent = 24,
  nextScheduled = "Tomorrow, 08:00 AM",
}: BotMessageCardProps) {
  return (
    <div className={cn(
      getCardClasses('dark'),
      "p-6 h-full flex flex-col group glow-indigo-hover transition-all duration-500"
    )}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em]">
          Bot Collector
        </h3>
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <span className="text-[9px] font-black text-emerald-500 dark:text-emerald-400 uppercase tracking-widest">
            Active
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/15 to-indigo-600/5 flex items-center justify-center mb-3 border border-indigo-500/20 shadow-[inset_0_0_20px_rgba(99,102,241,0.05)] animate-float">
          <Bot className="w-9 h-9 text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
        </div>
        <span className="text-[9px] font-black px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 uppercase tracking-widest mb-4">
          {mode} MODE
        </span>
        
        <div className="grid grid-cols-3 w-full gap-2 border-y border-slate-200/50 dark:border-white/5 py-4">
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-slate-500 uppercase tracking-wider">Sent</span>
            <span className="text-sm font-black text-slate-900 dark:text-slate-100">{remindersSent}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-slate-500 uppercase tracking-wider">Last</span>
            <span className="text-[10px] font-black text-slate-900 dark:text-slate-100 truncate">{formatRelativeTime(lastReminder)}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-slate-500 uppercase tracking-wider">Next</span>
            <span className="text-[10px] font-black text-slate-900 dark:text-slate-100 truncate">{nextScheduled}</span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Last Message</p>
        <div className="relative p-4 rounded-2xl bg-slate-100/40 dark:bg-slate-950/45 border border-slate-200/50 dark:border-white/5 shadow-inner">
          <p className="text-xs font-medium text-slate-750 dark:text-slate-350 italic">
            &quot;{message}&quot;
          </p>
          <div className="absolute -top-1.5 left-7 w-3.5 h-3.5 bg-slate-100/40 dark:bg-slate-950/45 border-l border-t border-slate-200/50 dark:border-white/5 rotate-45" />
        </div>
      </div>

      <div className="mt-auto">
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 text-[10px] uppercase font-bold py-5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all duration-300"
        >
          <Link href="/bot" className="flex items-center justify-center gap-2">
            <MessageSquare className="w-3 h-3" /> Go to Bot Log
          </Link>
        </Button>
      </div>
    </div>
  )
}
