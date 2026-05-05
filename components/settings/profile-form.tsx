'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth-context';
import { User as UserIcon, Phone, MapPin, Calendar, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProfileForm() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    address: user?.address || '',
    dateOfBirth: user?.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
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
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth) : undefined,
      });
      setMessage({ type: 'success', text: 'Profile updated successfully' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to update profile',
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
        {/* Full Name */}
        <div className="space-y-3">
          <label htmlFor="fullName" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Full Name
          </label>
          <div className="relative group">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Your full name"
              value={formData.fullName}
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

        {/* Phone */}
        <div className="space-y-3">
          <label htmlFor="phone" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Phone Number
          </label>
          <div className="relative group">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+62"
              value={formData.phone}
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

        {/* Date of Birth */}
        <div className="space-y-3">
          <label htmlFor="dateOfBirth" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Date of Birth
          </label>
          <div className="relative group">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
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

        {/* Address */}
        <div className="space-y-3">
          <label htmlFor="address" className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">
            Home Address
          </label>
          <div className="relative group">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <Input
              id="address"
              name="address"
              type="text"
              placeholder="City, Country"
              value={formData.address}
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
            'Commit Changes'
          )}
        </Button>
      </div>
    </form>
  );
}
