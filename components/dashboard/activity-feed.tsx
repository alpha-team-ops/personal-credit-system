'use client'

import { ArrowDownRight, ArrowUpRight, Bot, ChevronRight } from 'lucide-react'
import { formatRelativeTime, formatRupiah, cn } from '@/lib/utils'
import Link from 'next/link'

interface Activity {
  id: string
  type: 'debit' | 'credit' | 'bot'
  title: string
  amount?: number
  timestamp: Date
  isNew?: boolean
}

interface ActivityFeedProps {
  activities?: Activity[]
}

export function ActivityFeed({
  activities = [
    {
      id: '1',
      type: 'debit',
      title: 'Tokopedia - Belanja',
      amount: -350000,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isNew: true,
    },
    {
      id: '2',
      type: 'credit',
      title: 'Payment - Bill March 2026',
      amount: 1000000,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: '3',
      type: 'bot',
      title: 'Bot Reminder - Bill Due',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: '4',
      type: 'debit',
      title: 'Indomaret - Snacks',
      amount: -50000,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: '5',
      type: 'credit',
      title: 'Cash Deposit',
      amount: 500000,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
  ],
}: ActivityFeedProps) {
  return (
    <div className={cn(
      "rounded-2xl p-6 backdrop-blur-md border h-full flex flex-col",
      "bg-white dark:bg-slate-900/70",
      "border-slate-200 dark:border-slate-700"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">
        Recent Activity
      </h3>

      <div className="flex flex-col gap-1 overflow-y-auto pr-1 -mr-1">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className={cn(
              "flex items-center gap-4 p-3 rounded-xl transition-all duration-200",
              activity.isNew 
                ? "bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-50 border border-slate-200 dark:border-slate-700/50" 
                : "hover:bg-slate-800/30 dark:hover:bg-slate-800/30 light:hover:bg-slate-50/50 border border-transparent"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
              activity.type === 'debit' ? "bg-red-500/10 text-red-500" :
              activity.type === 'credit' ? "bg-emerald-500/10 text-emerald-500" :
              "bg-indigo-500/10 text-indigo-500"
            )}>
              {activity.type === 'debit' && <ArrowDownRight className="w-5 h-5" />}
              {activity.type === 'credit' && <ArrowUpRight className="w-5 h-5" />}
              {activity.type === 'bot' && <Bot className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                {activity.title}
              </p>
              <p className="text-[10px] font-medium text-slate-500 uppercase">
                {formatRelativeTime(activity.timestamp)}
              </p>
            </div>

            {activity.amount !== undefined && (
              <p className={cn(
                "text-sm font-bold tabular-nums",
                activity.amount < 0 ? "text-red-500" : "text-emerald-500"
              )}>
                {activity.amount > 0 ? '+' : ''}{formatRupiah(activity.amount)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <Link 
          href="/transactions" 
          className="text-[10px] font-black text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 uppercase tracking-widest flex items-center gap-1 transition-colors"
        >
          View All Transactions <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  )
}
