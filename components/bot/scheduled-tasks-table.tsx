'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { cn, formatDate, formatDateWithTime } from '@/lib/utils'
import { Calendar, Clock, Send, AlertCircle, CheckCircle2 } from 'lucide-react'

interface ScheduledTask {
  id: string;
  userId: string;
  scheduledTime: Date;
  actionType: string;
  messagePreview: string;
  status: 'scheduled' | 'sent' | 'failed';
}

interface ScheduledTasksTableProps {
  tasks?: ScheduledTask[];
}

export function ScheduledTasksTable({
  tasks = [
    {
      id: 'task-001',
      userId: 'user-123',
      scheduledTime: new Date(new Date().getTime() + 24 * 60 * 60 * 1000),
      actionType: 'PAYMENT_REMINDER',
      messagePreview: 'Reminder: Your bill for March 2026 is due tomorrow. Total: Rp 2,500,000',
      status: 'scheduled',
    },
    {
      id: 'task-002',
      userId: 'user-123',
      scheduledTime: new Date(new Date().getTime() + 48 * 60 * 60 * 1000),
      actionType: 'OVERDUE_WARNING',
      messagePreview: 'Important: Payment is overdue. Please settle immediately to avoid penalties.',
      status: 'scheduled',
    },
    {
      id: 'task-003',
      userId: 'user-123',
      scheduledTime: new Date(new Date().getTime() - 2 * 60 * 60 * 1000),
      actionType: 'FRIENDLY_REMINDER',
      messagePreview: 'Hi! Just checking in - have you had a chance to review your bill?',
      status: 'sent',
    },
    {
      id: 'task-004',
      userId: 'user-123',
      scheduledTime: new Date('2026-05-10 10:00:00'),
      actionType: 'STRICT_NOTICE',
      messagePreview: 'Payment action required. Your account may be restricted if payment is not received.',
      status: 'scheduled',
    },
  ],
}: ScheduledTasksTableProps) {
  const getActionTypeStyles = (type: string) => {
    const styles: Record<string, string> = {
      'FRIENDLY_REMINDER': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      'PAYMENT_REMINDER': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      'OVERDUE_WARNING': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      'STRICT_NOTICE': 'bg-orange-500/10 text-orange-500 border-orange-500/20',
      'RECOVERY_ACTION': 'bg-red-500/10 text-red-500 border-red-500/20',
    }
    return styles[type] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="h-3 w-3 text-blue-500" />
      case 'sent': return <CheckCircle2 className="h-3 w-3 text-emerald-500" />
      case 'failed': return <AlertCircle className="h-3 w-3 text-red-500" />
      default: return null
    }
  }

  return (
    <div className={cn(
      "rounded-3xl p-6 sm:p-10 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-10 sm:mb-12 flex items-center gap-3 ml-1">
        <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
          <Clock className="h-4 w-4" />
        </div>
        Intelligent Schedule Ledger
      </h3>

      <div className="overflow-x-auto -mx-6 sm:mx-0 px-6 sm:px-0">
        <Table className="min-w-[700px] sm:min-w-full">
          <TableHeader>
            <TableRow className="border-slate-700/50 hover:bg-transparent">
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 sm:px-6 py-6">Scheduled Execution</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 sm:px-6 py-6">Action Category</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 sm:px-6 py-6">Content Preview</TableHead>
              <TableHead className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center px-4 sm:px-6 py-6">Protocol Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow
                key={task.id}
                className="border-slate-700/30 dark:border-slate-700/30 light:border-slate-100 hover:bg-slate-800/10 dark:hover:bg-slate-800/10 light:hover:bg-slate-50/50 transition-colors"
              >
                <TableCell className="px-4 sm:px-6 py-8">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 font-black text-xs sm:text-base tabular-nums whitespace-nowrap">
                      <Calendar className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-slate-400 flex-shrink-0" />
                      {formatDate(task.scheduledTime)}
                    </div>
                    <div className="text-[9px] sm:text-[10px] font-black text-slate-500 uppercase tracking-widest ml-6 sm:ml-7 opacity-70">
                      {formatDateWithTime(task.scheduledTime).split(' ').slice(-2).join(' ')}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4 sm:px-6 py-8">
                  <Badge className={cn(getActionTypeStyles(task.actionType), "rounded-xl font-black text-[8px] sm:text-[10px] uppercase tracking-widest whitespace-nowrap px-3 py-1.5 shadow-sm")}>
                    {task.actionType.replace(/_/g, ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 sm:px-6 py-8 min-w-[250px] max-w-[400px]">
                  <p className="truncate text-xs sm:text-sm font-bold italic text-slate-600 dark:text-slate-400 leading-relaxed">&quot;{task.messagePreview}&quot;</p>
                </TableCell>
                <TableCell className="text-center px-4 sm:px-6 py-8">
                  <div className="flex items-center justify-center">
                    <Badge variant="outline" className={cn(
                      "rounded-xl font-black text-[8px] sm:text-[10px] uppercase tracking-widest flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 shadow-sm",
                      task.status === 'scheduled' ? 'border-blue-500/20 text-blue-500 bg-blue-500/5' :
                      task.status === 'sent' ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5' :
                      'border-red-500/20 text-red-500 bg-red-500/5'
                    )}>
                      {getStatusIcon(task.status)}
                      {task.status}
                    </Badge>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
