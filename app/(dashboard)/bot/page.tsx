'use client'

import { BotStatusCard } from '@/components/bot/bot-status-card'
import { ScheduledTasksTable } from '@/components/bot/scheduled-tasks-table'
import { ActivityLog } from '@/components/bot/activity-log'
import { Settings, Activity, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function BotCollectorPage() {
  const mockLogEntries = [
    { id: 'log-001', timestamp: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), mode: 'FRIENDLY', channel: 'WHATSAPP', message: 'Hi! Just checking in - have you had a chance to review your bill? Let me know if you need any help.', trigger: 'SCHEDULED_REMINDER', userId: 'user-123' },
    { id: 'log-002', timestamp: new Date(new Date().getTime() - 5 * 60 * 60 * 1000), mode: 'FRIENDLY', channel: 'SMS', message: 'Hi! Your bill is coming due in 3 days. Would you like a payment reminder?', trigger: 'DUE_DATE_APPROACHING', userId: 'user-123' },
    { id: 'log-003', timestamp: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), mode: 'REMINDER', channel: 'EMAIL', message: 'Your March 2026 bill is now due. Please settle the outstanding balance of Rp 2,500,000.', trigger: 'BILL_DUE', userId: 'user-123' },
    { id: 'log-004', timestamp: new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000), mode: 'REMINDER', channel: 'WHATSAPP', message: 'Reminder: Your payment is 3 days overdue. Please make payment immediately.', trigger: 'OVERDUE_ESCALATION', userId: 'user-123' },
    { id: 'log-005', timestamp: new Date(new Date().getTime() - 5 * 24 * 60 * 60 * 1000), mode: 'STRICT', channel: 'SMS', message: 'WARNING: Your account is now 5 days overdue. Immediate payment required to avoid penalties.', trigger: 'STRICT_COLLECTION', userId: 'user-123' },
    { id: 'log-006', timestamp: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000), mode: 'STRICT', channel: 'PHONE', message: 'Call attempt made regarding outstanding payment. Left voicemail.', trigger: 'PHONE_COLLECTION', userId: 'user-123' },
    { id: 'log-007', timestamp: new Date(new Date().getTime() - 10 * 24 * 60 * 60 * 1000), mode: 'AGGRESSIVE', channel: 'EMAIL', message: 'Legal notice: Failure to pay will result in account suspension and potential legal action.', trigger: 'LEGAL_ESCALATION', userId: 'user-123' },
    { id: 'log-008', timestamp: new Date(new Date().getTime() - 15 * 24 * 60 * 60 * 1000), mode: 'RECOVERY', channel: 'SMS', message: 'Your account has been suspended. Contact support immediately for recovery options.', trigger: 'ACCOUNT_SUSPENSION', userId: 'user-123' },
  ]

  const mockScheduledTasks = [
    { id: 'task-001', userId: 'user-123', scheduledTime: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), actionType: 'PAYMENT_REMINDER', messagePreview: 'Reminder: Your bill for March 2026 is due tomorrow. Total: Rp 2,500,000', status: 'scheduled' as const },
    { id: 'task-002', userId: 'user-123', scheduledTime: new Date(new Date().getTime() + 48 * 60 * 60 * 1000), actionType: 'OVERDUE_WARNING', messagePreview: 'Important: Payment is overdue. Please settle immediately to avoid penalties.', status: 'scheduled' as const },
    { id: 'task-003', userId: 'user-123', scheduledTime: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), actionType: 'FRIENDLY_REMINDER', messagePreview: 'Hi! Just checking in - have you had a chance to review your bill?', status: 'sent' as const },
    { id: 'task-004', userId: 'user-123', scheduledTime: new Date('2026-05-10 10:00:00'), actionType: 'STRICT_NOTICE', messagePreview: 'Payment action required. Your account may be restricted if payment is not received.', status: 'scheduled' as const },
  ]

  return (
    <div className="space-y-10 pb-24 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tighter uppercase">
            Bot Collector
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-bold text-sm uppercase tracking-wider">
            Automated payment reminders and collection management
          </p>
        </div>
        <Button asChild className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20 self-start md:self-auto group">
          <Link href="/bot/settings">
            <Settings className="h-4 w-4 mr-2" />
            Configure Bot
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>

      {/* Tab Nav */}
      <div className="flex gap-2 border-b border-slate-100 dark:border-slate-800/50 pb-2">
        <div className="px-4 py-2 border-b-2 border-blue-500 text-blue-500 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
          <Activity className="h-3.5 w-3.5" />
          Activity Log
        </div>
        <Link href="/bot/settings" className="px-4 py-2 border-b-2 border-transparent text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
          <Settings className="h-3.5 w-3.5" />
          Settings
        </Link>
      </div>

      {/* Bot Status Card */}
      <BotStatusCard
        isActive={true}
        currentMode="FRIENDLY"
        totalRemindersSent={12}
        lastActivityAt={new Date(new Date().getTime() - 2 * 60 * 60 * 1000)}
      />

      {/* Scheduled Tasks */}
      <ScheduledTasksTable tasks={mockScheduledTasks} />

      {/* Activity Log */}
      <ActivityLog entries={mockLogEntries} />
    </div>
  )
}
