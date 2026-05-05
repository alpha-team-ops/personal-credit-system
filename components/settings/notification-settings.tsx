'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bell, Mail, MessageSquare, Phone, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NotificationSettings() {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    billReminders: true,
    overdueAlerts: true,
    weeklyReport: true,
    marketingEmails: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setMessage({ type: 'success', text: 'Communication protocols updated successfully' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'System error: Failed to update preferences',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleItem = (
    key: keyof typeof preferences,
    label: string,
    icon: React.ReactNode,
    description: string
  ) => (
    <div className={cn(
      "flex items-center justify-between p-5 rounded-2xl border transition-all duration-300",
      "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
      "hover:border-emerald-500/20"
    )}>
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700 shadow-sm">
          {icon}
        </div>
        <div>
          <p className="text-sm font-black text-slate-900 dark:text-slate-100 tracking-tight">{label}</p>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{description}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={preferences[key]}
          onChange={() => handleToggle(key)}
          disabled={isLoading}
          className="sr-only peer"
        />
        <div className={cn(
          "w-11 h-6 rounded-full transition-all duration-300",
          "bg-slate-200 dark:bg-slate-800",
          "peer-checked:bg-emerald-500",
          "after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-md",
          "peer-checked:after:translate-x-full"
        )}></div>
      </label>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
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

      {/* Notification Channels */}
      <div className="space-y-5">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Communication Channels</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {toggleItem(
            'emailNotifications',
            'Email Sync',
            <Mail className="w-4 h-4" />,
            'Primary channel for statements'
          )}
          {toggleItem(
            'smsNotifications',
            'Direct SMS',
            <MessageSquare className="w-4 h-4" />,
            'Short-form instant alerts'
          )}
          {toggleItem(
            'pushNotifications',
            'Push Engine',
            <Bell className="w-4 h-4" />,
            'System-level browser notices'
          )}
        </div>
      </div>

      {/* Alert Types */}
      <div className="space-y-5">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Protocol Triggers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {toggleItem(
            'billReminders',
            'Repayment Reminders',
            <Phone className="w-4 h-4" />,
            'Pre-deadline notifications'
          )}
          {toggleItem(
            'overdueAlerts',
            'Escalation Alerts',
            <AlertCircle className="w-4 h-4" />,
            'Immediate notice for arrears'
          )}
          {toggleItem(
            'weeklyReport',
            'Portfolio Digest',
            <Mail className="w-4 h-4" />,
            'Weekly performance summary'
          )}
        </div>
      </div>

      {/* Marketing */}
      <div className="space-y-5">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Marketing Matrix</h3>
        {toggleItem(
          'marketingEmails',
          'Insights & Offers',
          <Mail className="w-4 h-4" />,
          'Receive personalized credit tips'
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto min-w-[200px] h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/20"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-3 animate-spin" />
              Syncing...
            </>
          ) : (
            'Save Preferences'
          )}
        </Button>
      </div>
    </form>
  );
}
