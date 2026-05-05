'use client'

import { useState } from 'react'
import { cn, formatDate } from '@/lib/utils'
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BillMarker {
  date: Date
  status: 'PAID' | 'UPCOMING' | 'OVERDUE'
  amount: number
  title: string
}

interface BillCalendarProps {
  markers: BillMarker[]
}

export function BillCalendar({ markers }: BillCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const days = []
  // Empty slots for previous month
  for (let i = 0; i < (firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1); i++) {
    days.push(<div key={`empty-${i}`} className="h-14 sm:h-20" />)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i)
    const dayMarkers = markers.filter(m => 
      m.date.getDate() === i && 
      m.date.getMonth() === currentDate.getMonth() &&
      m.date.getFullYear() === currentDate.getFullYear()
    )

    const isToday = i === new Date().getDate() && 
                    currentDate.getMonth() === new Date().getMonth() &&
                    currentDate.getFullYear() === new Date().getFullYear()

    days.push(
      <div 
        key={i} 
        className={cn(
          "h-14 sm:h-20 border border-slate-100 dark:border-slate-800/50 p-1 sm:p-2 relative group transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-800/30",
          isToday && "bg-emerald-500/[0.03] dark:bg-emerald-500/[0.05]"
        )}
      >
        <span className={cn(
          "text-[10px] sm:text-xs font-bold",
          isToday ? "text-emerald-500" : "text-slate-400 dark:text-slate-500"
        )}>
          {i}
        </span>

        <div className="mt-1 space-y-1">
          {dayMarkers.map((marker, idx) => (
            <div 
              key={idx}
              className={cn(
                "h-1 sm:h-1.5 w-full rounded-full",
                marker.status === 'PAID' ? "bg-emerald-500" :
                marker.status === 'OVERDUE' ? "bg-red-500" :
                "bg-amber-500"
              )}
              title={`${marker.title}: ${marker.amount}`}
            />
          ))}
        </div>

        {dayMarkers.length > 0 && (
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-[2px] z-10 p-2">
             <div className="text-center">
                <p className="text-[8px] font-black uppercase text-slate-500 leading-tight">
                  {dayMarkers[0].status}
                </p>
                <p className="text-[10px] font-black text-slate-900 dark:text-slate-100">
                  {dayMarkers.length} Bill{dayMarkers.length > 1 ? 's' : ''}
                </p>
             </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn(
      "rounded-3xl p-6 md:p-8 backdrop-blur-md border transition-all duration-300",
      "bg-white dark:bg-slate-900/40",
      "border-slate-200 dark:border-slate-700/50"
    )}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <CalendarIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bill Calendar</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={prevMonth} className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={nextMonth} className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px border-b border-slate-100 dark:border-slate-800 mb-px">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="py-2 text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{day}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border-l border-t border-slate-100 dark:border-slate-800">
        {days}
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t border-slate-100 dark:border-slate-800/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Paid</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Upcoming</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Overdue</span>
        </div>
      </div>
    </div>
  )
}
