'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-3 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <Lock className="w-5 h-5 text-emerald-400" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">Welcome Back</h1>
        <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Sign in to your credit account</p>
      </div>

      {/* Demo Credentials Info */}
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 text-xs text-slate-300 flex flex-col gap-1.5 shadow-[inset_0_0_20px_rgba(16,185,129,0.02)]">
        <p className="font-extrabold text-emerald-400 uppercase tracking-widest text-[9px] mb-0.5">Demo Account</p>
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Email:</span>
          <code className="bg-slate-950/60 px-2 py-0.5 rounded-lg border border-white/5 text-emerald-400 font-mono text-[10px]">user@example.com</code>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Password:</span>
          <code className="bg-slate-950/60 px-2 py-0.5 rounded-lg border border-white/5 text-emerald-400 font-mono text-[10px]">password123</code>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 bg-red-950/20 border border-red-500/20 rounded-2xl p-4 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Email Field */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-600 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 h-11 bg-slate-950/30 border-white/5 text-slate-100 placeholder:text-slate-600 rounded-xl focus:border-emerald-500/30 focus:ring-emerald-500/20 transition-all duration-300"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center">
          <input
            id="remember"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded-md bg-slate-950 border-white/5 cursor-pointer text-emerald-500 focus:ring-emerald-500/20"
            disabled={isLoading}
          />
          <label htmlFor="remember" className="ml-2 text-xs text-slate-400 font-medium cursor-pointer">
            Remember me
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black uppercase tracking-widest text-xs rounded-xl h-11 transition-all duration-300 shadow-lg shadow-emerald-500/10 active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin text-slate-950" />
              Signing in...
            </>
          ) : (
            'Sign In'
          )}
        </Button>
      </form>

      {/* Sign Up Link */}
      <p className="text-center text-slate-400 text-xs font-medium">
        Don&apos;t have an account?{' '}
        <Link href="/auth/register" className="text-emerald-450 hover:text-emerald-400 font-bold transition-colors">
          Create one
        </Link>
      </p>
    </div>
  );
}
