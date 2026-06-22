'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, User, Phone, MapPin, IdCard, AlertCircle, Loader2, Calendar } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    address: '',
    identityNumber: '',
    dateOfBirth: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.email || !formData.password || !formData.fullName) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      const { confirmPassword, ...registerData } = formData;
      await register({
        ...registerData,
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth) : undefined,
      });
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-3 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <User className="w-5 h-5 text-emerald-400" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">Create Account</h1>
        <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Register to start managing your credit</p>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 bg-red-950/20 border border-red-500/20 rounded-2xl p-4 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Column 1: Personal Profile */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest border-b border-white/5 pb-1">Personal Profile</h3>
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div className="space-y-1.5">
              <label htmlFor="dateOfBirth" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Date of Birth
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Identity Number */}
            <div className="space-y-1.5">
              <label htmlFor="identityNumber" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Identity Number (KTP)
              </label>
              <div className="relative">
                <IdCard className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="identityNumber"
                  name="identityNumber"
                  placeholder="3173051234567890"
                  value={formData.identityNumber}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label htmlFor="address" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="address"
                  name="address"
                  placeholder="Jakarta, Indonesia"
                  value={formData.address}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-655 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>

          {/* Column 2: Account & Security */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest border-b border-white/5 pb-1">Contact & Security</h3>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+62812345678"
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label htmlFor="confirmPassword" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-650 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black uppercase tracking-widest text-xs rounded-xl h-11 transition-all duration-300 shadow-lg shadow-emerald-500/10 active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin text-slate-950" />
              Creating account...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </form>

      {/* Login Link */}
      <p className="text-center text-slate-400 text-xs font-medium">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-emerald-450 hover:text-emerald-400 font-bold transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
}
