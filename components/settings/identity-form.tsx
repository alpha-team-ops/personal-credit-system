'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth-context';
import { CreditCard, Users, Phone, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function IdentityForm() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    identityNumber: user?.identityNumber || '',
    emergencyContact: user?.emergencyContact || '',
    emergencyContactPhone: user?.emergencyContactPhone || '',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      await updateProfile({
        identityNumber: formData.identityNumber,
        emergencyContact: formData.emergencyContact,
        emergencyContactPhone: formData.emergencyContactPhone,
      });
      setMessage({ type: 'success', text: 'Identity information updated successfully' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to update identity',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Identity Number */}
        <div className="space-y-3 md:col-span-2">
          <label htmlFor="identityNumber" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Government Identity Number (KTP/ID)
          </label>
          <div className="relative group">
            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="identityNumber"
              name="identityNumber"
              type="text"
              placeholder="16-digit ID number"
              value={formData.identityNumber}
              onChange={handleChange}
              disabled={isLoading}
              className={cn(
                "h-14 pl-12 rounded-2xl transition-all duration-300 font-bold",
                "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900 dark:text-slate-100"
              )}
            />
          </div>
          <p className="text-[10px] font-bold text-slate-400">Ensures compliance with national financial regulations.</p>
        </div>

        {/* Emergency Contact */}
        <div className="space-y-3">
          <label htmlFor="emergencyContact" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Emergency Contact Name
          </label>
          <div className="relative group">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="emergencyContact"
              name="emergencyContact"
              type="text"
              placeholder="Jane Doe"
              value={formData.emergencyContact}
              onChange={handleChange}
              disabled={isLoading}
              className={cn(
                "h-14 pl-12 rounded-2xl transition-all duration-300 font-bold",
                "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900 dark:text-slate-100"
              )}
            />
          </div>
        </div>

        {/* Emergency Contact Phone */}
        <div className="space-y-3">
          <label htmlFor="emergencyContactPhone" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Emergency Contact Phone
          </label>
          <div className="relative group">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="emergencyContactPhone"
              name="emergencyContactPhone"
              type="tel"
              placeholder="+62"
              value={formData.emergencyContactPhone}
              onChange={handleChange}
              disabled={isLoading}
              className={cn(
                "h-14 pl-12 rounded-2xl transition-all duration-300 font-bold",
                "bg-slate-100 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800",
                "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-900 dark:text-slate-100"
              )}
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto min-w-[200px] h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/20"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-3 animate-spin" />
              Processing...
            </>
          ) : (
            'Update Identity Ledger'
          )}
        </Button>
      </div>
    </form>
  );
}
