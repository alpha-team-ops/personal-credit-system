'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { User, Camera, Star, TrendingUp, ShieldCheck } from 'lucide-react'

export function ProfileSection() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.fullName || '')
  const [email, setEmail] = useState(user?.email || '')
  const creditScore = 742

  const getScoreColor = (s: number) => s >= 700 ? 'text-emerald-500' : s >= 600 ? 'text-amber-500' : 'text-red-500'
  const getScoreLabel = (s: number) => s >= 750 ? 'Excellent' : s >= 700 ? 'Good' : s >= 650 ? 'Fair' : 'Poor'

  return (
    <div className="space-y-10">
      {/* Avatar & Credit Score */}
      <div className="flex">
        <div className="flex flex-col items-center gap-4">
          <div className="relative group">
            <div className="h-28 w-28 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-500/20">
              <User className="h-14 w-14 text-white" />
            </div>
            <button className="absolute inset-0 rounded-3xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="h-6 w-6 text-white" />
            </button>
          </div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Change Avatar</p>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 text-white relative overflow-hidden">
            <div className="absolute right-6 top-6 opacity-10"><Star className="h-16 w-16" /></div>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Credit Score</p>
            <div className="flex items-end gap-4">
              <p className={cn("text-6xl font-black tabular-nums tracking-tighter", getScoreColor(creditScore))}>
                {creditScore}
              </p>
              <div className="mb-2">
                <span className={cn("text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border",
                  creditScore >= 700 ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" : "text-amber-500 bg-amber-500/10 border-amber-500/20"
                )}>
                  {getScoreLabel(creditScore)}
                </span>
              </div>
            </div>
            <div className="mt-4 relative">
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 rounded-full" style={{ width: `${((creditScore - 300) / 550) * 100}%` }} />
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 h-4 w-1 bg-white rounded-full shadow-lg" style={{ left: `${((creditScore - 300) / 550) * 100}%`, transform: 'translate(-50%, -50%)' }} />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[8px] font-bold text-slate-500">300</span>
              <span className="text-[8px] font-bold text-slate-500">850</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Name</Label>
          <Input value={name} onChange={e => setName(e.target.value)} className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black" />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</Label>
          <Input value={email} onChange={e => setEmail(e.target.value)} type="email" className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black" />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Phone Number</Label>
          <Input defaultValue="+62 812 3456 7890" className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black" />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Timezone</Label>
          <Input defaultValue="Asia/Jakarta (WIB)" className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-transparent font-black" />
        </div>
      </div>

      <Button className="h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-8 shadow-lg shadow-blue-500/20">
        Save Profile
      </Button>
    </div>
  )
}
