import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Mail,
  ArrowLeft,
  Sparkles,
  Key,
  CheckCircle2,
  AlertCircle,
  Database,
  ExternalLink,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const AdminLogin: React.FC = () => {
  const { loginWithSupabaseAuth, loginAsDemoAdmin, setCurrentView } = usePortfolio();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await loginWithSupabaseAuth(email, password);
      if (!res.success) {
        setErrorMessage(res.error || 'Invalid credentials or connection error.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="max-w-md w-full">
        {/* Back link */}
        <button
          onClick={() => setCurrentView('public')}
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Public Portfolio</span>
        </button>

        {/* Login Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white/90 dark:bg-[#080b1a]/95 backdrop-blur-2xl border border-slate-200 dark:border-cyan-500/30 shadow-2xl shadow-cyan-950/30">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-0.5 mb-4 shadow-lg shadow-cyan-500/30">
              <div className="w-full h-full bg-slate-900 dark:bg-[#070913] rounded-[14px] flex items-center justify-center">
                <Shield className="w-7 h-7 text-cyan-400" />
              </div>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Admin Control Center
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
              Secured with Supabase Authentication & RLS
            </p>
          </div>

          {errorMessage && (
            <div className="mb-6 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@celestial-portfolio.io"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-pass-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-md shadow-cyan-500/20 active:scale-98 transition-all disabled:opacity-50"
            >
              <Key className="w-4 h-4" />
              <span>{isLoading ? 'Authenticating...' : 'Sign In via Supabase'}</span>
            </button>
          </form>

          {/* Quick Demo Access Mode Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <span className="relative px-3 bg-white dark:bg-[#080b1a] text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Instant Sandbox Access
            </span>
          </div>

          <button
            id="demo-admin-login-btn"
            onClick={loginAsDemoAdmin}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-xs text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all active:scale-98"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Instant Demo Admin Mode</span>
          </button>

          <p className="mt-4 text-[11px] text-center text-slate-500 dark:text-slate-400 leading-relaxed">
            Demo mode enables full interactive CRUD operations, local database persistence, and project ZIP packaging without requiring immediate Supabase credentials.
          </p>
        </div>
      </div>
    </div>
  );
};
