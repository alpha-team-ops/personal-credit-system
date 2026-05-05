'use client'

import { useState } from 'react'
import { cn, formatRupiah } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { 
  Download, Trash2, Shield, Database, FileText, 
  AlertTriangle, Eye, EyeOff, Lock, Key
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useToast } from '@/lib/toast-context'

export function DataPrivacySection() {
  const { addToast } = useToast()
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [twoFA, setTwoFA] = useState(false)
  const [dataSharing, setDataSharing] = useState(false)

  const handleExport = () => {
    addToast({ type: 'success', title: 'Export started', description: 'Your data will be ready within 24 hours. We\'ll email you.', duration: 4000 })
  }

  return (
    <div className="space-y-10">
      {/* Data Export */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Database className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Your Data</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Export All Data', desc: 'Full JSON export of your account', icon: Download, action: handleExport, color: 'bg-blue-500 hover:bg-blue-600 shadow-blue-500/20' },
            { label: 'Export Transactions', desc: 'CSV format, all history', icon: FileText, action: handleExport, color: 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/10 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white' },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <button key={idx} onClick={item.action}
                className={cn("p-6 rounded-3xl text-left transition-all group text-white shadow-xl", item.color)}
              >
                <Icon className="h-8 w-8 mb-4 opacity-80" />
                <p className="font-black text-sm uppercase tracking-widest">{item.label}</p>
                <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">{item.desc}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Security */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-blue-500" />
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest">Security</h4>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security via OTP', value: twoFA, onChange: setTwoFA, badge: twoFA ? '2FA Active' : 'Not Set' },
            { label: 'Anonymous Data Sharing', desc: 'Help us improve by sharing anonymized usage stats', value: dataSharing, onChange: setDataSharing, badge: dataSharing ? 'Enabled' : 'Disabled' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">{item.label}</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{item.desc}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn(
                  "text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border",
                  item.value ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" : "text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                )}>{item.badge}</span>
                <Switch checked={item.value} onCheckedChange={item.onChange} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <h4 className="text-sm font-black text-red-500 uppercase tracking-widest">Danger Zone</h4>
        </div>
        <div className="p-6 rounded-3xl bg-red-500/[0.03] border border-red-500/20 space-y-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">
            Deleting your account is permanent. All your data, transactions, installments, and goals will be erased and cannot be recovered.
          </p>
          <Button
            variant="outline"
            onClick={() => setIsDeleteModalOpen(true)}
            className="h-12 rounded-xl border-red-500/30 text-red-500 hover:bg-red-500/10 font-black text-[10px] uppercase tracking-widest"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete My Account
          </Button>
        </div>
      </div>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="max-w-md rounded-[2.5rem] border-red-500/20 bg-white dark:bg-slate-900 p-8">
          <DialogHeader className="mb-6">
            <div className="h-12 w-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 mb-4">
              <Trash2 className="h-6 w-6" />
            </div>
            <DialogTitle className="text-xl font-black text-red-500 uppercase tracking-tight">Delete Account</DialogTitle>
            <DialogDescription className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">This action cannot be undone</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed">
              Type <span className="font-black text-red-500">DELETE MY ACCOUNT</span> to confirm:
            </p>
            <Input value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)}
              placeholder="DELETE MY ACCOUNT"
              className="h-12 rounded-2xl bg-red-500/5 border border-red-500/20 font-black text-red-500 placeholder:text-red-300"
            />
            <Button disabled={deleteConfirm !== 'DELETE MY ACCOUNT'}
              className="w-full h-12 rounded-xl bg-red-500 hover:bg-red-600 text-white font-black text-[10px] uppercase tracking-widest disabled:opacity-40"
            >
              Permanently Delete Account
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
