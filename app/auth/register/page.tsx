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
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-500/30 mb-4">
          <User className="w-6 h-6 text-emerald-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">Create Account</h1>
        <p className="text-slate-400">Register to start managing your credit</p>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 bg-red-900/20 border border-red-500/30 rounded-lg p-4 text-red-100 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-200">
            Full Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="fullName"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-slate-200">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium text-slate-200">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+62812345678"
              value={formData.phone}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Date of Birth */}
        <div className="space-y-2">
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-slate-200">
            Date of Birth
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Address */}
        <div className="space-y-2">
          <label htmlFor="address" className="block text-sm font-medium text-slate-200">
            Address
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="address"
              name="address"
              placeholder="Jakarta, Indonesia"
              value={formData.address}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Identity Number */}
        <div className="space-y-2">
          <label htmlFor="identityNumber" className="block text-sm font-medium text-slate-200">
            Identity Number (KTP)
          </label>
          <div className="relative">
            <IdCard className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="identityNumber"
              name="identityNumber"
              placeholder="3173051234567890"
              value={formData.identityNumber}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium text-slate-200">
            Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              required
              disabled={isLoading}
            />
          </div>
          <p className="text-xs text-slate-400">At least 6 characters</p>
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-200">
            Confirm Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="pl-10 bg-slate-900/50 border-slate-700/50 text-slate-100"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 h-10"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating account...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </form>

      {/* Login Link */}
      <p className="text-center text-slate-400 text-sm">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-emerald-400 hover:text-emerald-300 font-semibold">
          Sign in
        </Link>
      </p>
    </div>
  );
}
