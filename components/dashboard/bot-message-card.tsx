'use client'

import { Button } from '@/components/ui/button'
import { cn, formatRelativeTime } from '@/lib/utils'
import { Bot, MessageSquare } from 'lucide-react'
import Link from 'next/link'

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
      "rounded-2xl p-6 backdrop-blur-md border h-full flex flex-col",
      "bg-white dark:bg-slate-900/70",
      "border-slate-200 dark:border-slate-700"
    )}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
          Bot Collector
        </h3>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">
            Active
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-3 border border-indigo-500/20">
          <Bot className="w-10 h-10 text-indigo-500" />
        </div>
        <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 uppercase tracking-widest mb-4">
          {mode} MODE
        </span>
        
        <div className="grid grid-cols-3 w-full gap-2 border-y border-slate-200 dark:border-slate-700/50 py-4">
          <div className="flex flex-col">
            <span className="text-[8px] font-bold text-slate-500 uppercase">Sent</span>
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{remindersSent}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-bold text-slate-500 uppercase">Last</span>
            <span className="text-[10px] font-bold text-slate-900 dark:text-slate-100 truncate">{formatRelativeTime(lastReminder)}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-bold text-slate-500 uppercase">Next</span>
            <span className="text-[10px] font-bold text-slate-900 dark:text-slate-100 truncate">{nextScheduled}</span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Last Message</p>
        <div className="relative p-4 rounded-2xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border border-slate-200 dark:border-slate-700/50">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400 italic">
            &quot;{message}&quot;
          </p>
          <div className="absolute -top-2 left-6 w-4 h-4 bg-inherit border-l border-t border-inherit rotate-45" />
        </div>
      </div>

      <div className="mt-auto">
        <Button
          variant="outline"
          size="sm"
          asChild
          className="w-full border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] uppercase font-bold"
        >
          <Link href="/bot" className="flex items-center justify-center gap-2">
            <MessageSquare className="w-3 h-3" /> Go to Bot Log
          </Link>
        </Button>
      </div>
    </div>
  )
}
