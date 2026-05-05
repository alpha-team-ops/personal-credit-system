'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, AlertCircle, CheckCircle, Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SecurityForm() {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleShowPassword = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Please fill in all fields' });
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (formData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setMessage({ type: 'success', text: 'Security protocol updated: Password changed' });
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Security breach: Failed to update password',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheck className="h-4 w-4 text-indigo-500" />
          <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Security Advisory</p>
        </div>
        <ul className="space-y-3">
          {[
            'Utilize complex entropy: Use a mix of alphanumeric and symbols',
            'Sovereign privacy: Never share your credentials',
            'Cyclic updates: Rotate your password every 90 days'
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
              <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1 flex-shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {message && (
        <div className={cn(
          "flex items-center gap-4 rounded-2xl p-5 border transition-all duration-300",
          message.type === 'success'
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
            : "bg-red-500/10 border-red-500/20 text-red-500"
        )}>
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span className="text-sm font-bold tracking-tight">{message.text}</span>
        </div>
      )}

      <div className="space-y-6">
        {/* Current Password */}
        <div className="space-y-3">
          <label htmlFor="currentPassword" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Current Access Key
          </label>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <Input
              id="currentPassword"
              name="currentPassword"
              type={showPasswords.current ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.currentPassword}
              onChange={handleChange}
              disabled={isLoading}
              className={cn(
                "h-14 pl-12 pr-12 rounded-2xl transition-all duration-300 font-bold",
                "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                "focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 dark:text-slate-100"
              )}
            />
            <button
              type="button"
              onClick={() => toggleShowPassword('current')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* New Password */}
          <div className="space-y-3">
            <label htmlFor="newPassword" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
              New Access Key
            </label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
              <Input
                id="newPassword"
                name="newPassword"
                type={showPasswords.new ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.newPassword}
                onChange={handleChange}
                disabled={isLoading}
                className={cn(
                  "h-14 pl-12 pr-12 rounded-2xl transition-all duration-300 font-bold",
                  "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                  "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900 dark:text-slate-100"
                )}
              />
              <button
                type="button"
                onClick={() => toggleShowPassword('new')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              >
                {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-3">
            <label htmlFor="confirmPassword" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Verify New Key
            </label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showPasswords.confirm ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isLoading}
                className={cn(
                  "h-14 pl-12 pr-12 rounded-2xl transition-all duration-300 font-bold",
                  "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                  "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900 dark:text-slate-100"
                )}
              />
              <button
                type="button"
                onClick={() => toggleShowPassword('confirm')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              >
                {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto min-w-[220px] h-14 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] shadow-lg shadow-indigo-500/20"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-3 animate-spin" />
              Updating Matrix...
            </>
          ) : (
            'Apply Security Update'
          )}
        </Button>
      </div>
    </form>
  );
}
