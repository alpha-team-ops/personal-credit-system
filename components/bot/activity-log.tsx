'use client'

import { Badge } from '@/components/ui/badge'
import { cn, formatDateWithTime, getStatusColor } from '@/lib/utils'
import { MessageSquare, MessageCircle, Mail, Phone, ArrowDown, ShieldCheck } from 'lucide-react'

interface LogEntry {
  id: string;
  timestamp: Date;
  mode: string;
  channel: string;
  message: string;
  trigger: string;
  userId: string;
}

interface ActivityLogProps {
  entries?: LogEntry[];
}

export function ActivityLog({
  entries = [
    {
      id: 'log-001',
      timestamp: new Date(new Date().getTime() - 2 * 60 * 60 * 1000),
      mode: 'FRIENDLY',
      channel: 'WHATSAPP',
      message: 'Hi! Just checking in - have you had a chance to review your bill? Let me know if you need any help.',
      trigger: 'SCHEDULED_REMINDER',
      userId: 'user-123',
    },
    {
      id: 'log-002',
      timestamp: new Date(new Date().getTime() - 5 * 60 * 60 * 1000),
      mode: 'FRIENDLY',
      channel: 'SMS',
      message: 'Hi! Your bill is coming due in 3 days. Would you like a payment reminder?',
      trigger: 'DUE_DATE_APPROACHING',
      userId: 'user-123',
    },
    {
      id: 'log-003',
      timestamp: new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
      mode: 'REMINDER',
      channel: 'EMAIL',
      message: 'Your March 2026 bill is now due. Please settle the outstanding balance of Rp 2,500,000.',
      trigger: 'BILL_DUE',
      userId: 'user-123',
    },
    {
      id: 'log-004',
      timestamp: new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000),
      mode: 'REMINDER',
      channel: 'WHATSAPP',
      message: 'Reminder: Your payment is 3 days overdue. Please make payment immediately.',
      trigger: 'OVERDUE_ESCALATION',
      userId: 'user-123',
    },
    {
      id: 'log-005',
      timestamp: new Date(new Date().getTime() - 5 * 24 * 60 * 60 * 1000),
      mode: 'STRICT',
      channel: 'SMS',
      message: 'WARNING: Your account is now 5 days overdue. Immediate payment required to avoid penalties.',
      trigger: 'STRICT_COLLECTION',
      userId: 'user-123',
    },
    {
      id: 'log-006',
      timestamp: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
      mode: 'STRICT',
      channel: 'PHONE',
      message: 'Call attempt made regarding outstanding payment. Left voicemail.',
      trigger: 'PHONE_COLLECTION',
      userId: 'user-123',
    },
    {
      id: 'log-007',
      timestamp: new Date(new Date().getTime() - 10 * 24 * 60 * 60 * 1000),
      mode: 'AGGRESSIVE',
      channel: 'EMAIL',
      message: 'Legal notice: Failure to pay will result in account suspension and potential legal action.',
      trigger: 'LEGAL_ESCALATION',
      userId: 'user-123',
    },
    {
      id: 'log-008',
      timestamp: new Date(new Date().getTime() - 15 * 24 * 60 * 60 * 1000),
      mode: 'RECOVERY',
      channel: 'SMS',
      message: 'Your account has been suspended. Contact support immediately for recovery options.',
      trigger: 'ACCOUNT_SUSPENSION',
      userId: 'user-123',
    },
  ],
}: ActivityLogProps) {
  const getChannelIcon = (channel: string) => {
    const iconProps = 'h-5 w-5'
    switch (channel) {
      case 'SMS': return <MessageSquare className={iconProps} />
      case 'WHATSAPP': return <MessageCircle className={iconProps} />
      case 'EMAIL': return <Mail className={iconProps} />
      case 'PHONE': return <Phone className={iconProps} />
      default: return <MessageSquare className={iconProps} />
    }
  }

  const getChannelColor = (channel: string) => {
    const colors: Record<string, string> = {
      'SMS': 'text-blue-500',
      'WHATSAPP': 'text-emerald-500',
      'EMAIL': 'text-purple-500',
      'PHONE': 'text-orange-500',
    }
    return colors[channel] || 'text-slate-400'
  }

  return (
    <div className={cn(
      "rounded-2xl p-6 sm:p-10 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-12 ml-1">Intelligence Activity Feed</h3>

      <div className="relative">
        {entries.map((entry, index) => (
          <div key={entry.id} className="relative pl-12 sm:pl-20 pb-16 sm:pb-24 last:pb-0">
            {/* Timeline Line */}
            {index < entries.length - 1 && (
              <div className="absolute left-5 sm:left-7 top-10 sm:top-14 bottom-0 w-px bg-slate-100 dark:bg-slate-800" />
            )}
            
            {/* Timeline Dot/Icon */}
            <div className={cn(
              "absolute left-0 top-0 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border transition-all duration-500 shadow-md z-10",
              index === 0
                ? "bg-emerald-500 text-white border-emerald-500 shadow-emerald-500/20"
                : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-400"
            )}>
              <div className={cn("flex-shrink-0", index === 0 ? "text-white" : getChannelColor(entry.channel))}>
                {(() => {
                  const Icon = getChannelIcon(entry.channel);
                  return <Icon.type {...Icon.props} className="h-5 w-5 sm:h-6 sm:w-6" />;
                })()}
              </div>
            </div>

            {/* Log content */}
            <div className="flex-1 min-w-0">
              {/* Header with Title & Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-6 sm:mb-8 pt-1 sm:pt-2">
                <span className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none">
                  {entry.channel} Protocol
                </span>
                <div className="flex items-center gap-3">
                  <Badge className={cn(
                    getStatusColor(entry.mode),
                    "rounded-lg font-black text-[9px] uppercase tracking-widest px-3 py-1 shadow-sm"
                  )}>
                    {entry.mode}
                  </Badge>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest tabular-nums">
                    {formatDateWithTime(entry.timestamp)}
                  </span>
                </div>
              </div>

              {/* Message Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700 relative overflow-hidden group shadow-sm transition-all hover:bg-slate-100/50 dark:hover:bg-slate-800/60">
                <p className="text-sm sm:text-base font-bold text-slate-600 dark:text-slate-300 leading-relaxed italic relative z-10 break-words">
                  &quot;{entry.message}&quot;
                </p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Footer / Trigger */}
              <div className="mt-6 sm:mt-8 flex items-center gap-4">
                <div className="h-px w-6 sm:w-10 bg-slate-200 dark:bg-slate-800" />
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Internal Trigger:</span>
                  <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-500/5 px-2 py-0.5 rounded-md">
                    {entry.trigger.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Protocol Guide */}
      <div className="mt-12 p-6 bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 rounded-2xl">
        <div className="flex items-center gap-3 mb-3">
          <ShieldCheck className="h-4 w-4 text-indigo-500" />
          <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Escalation Framework</p>
        </div>
        <p className="text-xs font-bold text-slate-500 leading-relaxed">
          The system follows a strict hierarchical protocol: <span className="text-emerald-500">FRIENDLY</span> → <span className="text-blue-500">REMINDER</span> → <span className="text-yellow-500">STRICT</span> → <span className="text-orange-500">AGGRESSIVE</span> → <span className="text-red-500">RECOVERY</span>. Escalation is determined by real-time risk assessment and payment velocity.
        </p>
      </div>
    </div>
  )
}
