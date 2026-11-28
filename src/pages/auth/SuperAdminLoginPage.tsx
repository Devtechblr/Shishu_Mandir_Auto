import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SuperAdminLoginPage: React.FC = () => {
  const { login, showToast } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('superadmin@shishumandir.org');
  const [password, setPassword] = useState('SuperAdmin@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login('super-admin', email);
    navigate('/super-admin/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#083D1C] via-[#0D642F] to-[#062912] text-white">
      {/* Centered / Split Layout distinct from Admin Login */}
      <div className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="text-center mb-8">
            <Link
              to="/"
              className="inline-block text-xs font-semibold text-emerald-200 hover:text-white mb-4"
            >
              ← Back to Portal Selection
            </Link>
            <div className="mx-auto mb-4 inline-flex items-center justify-center rounded-2xl bg-white p-2.5 shadow-xl ring-2 ring-[#F5A614]/60">
              <img
                src="/shishu-mandir-logo.jpg"
                alt="Shishu Mandir Logo"
                className="h-20 w-auto object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-[#F5A614]/40 px-3 py-1 text-xs font-medium text-amber-100 mb-3">
                <Sparkles className="h-3.5 w-3.5 text-[#F5A614]" />
                <span>Governance &amp; Approval Authority</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Super Admin Sign In
            </h1>
            <p className="mt-1.5 text-sm text-emerald-100/80">
              Shishu Mandir Central Governance &amp; Driver Approval Portal
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-white/95 p-6 sm:p-8 text-slate-900 shadow-2xl space-y-5 backdrop-blur-md"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Super Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="superadmin@shishumandir.org"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-purple-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Security Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Super Admin password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-11 py-2.5 text-sm text-slate-900 focus:border-purple-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-medium text-purple-700 hover:text-purple-900"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D642F] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#168D45] transition-all cursor-pointer"
            >
              <span>Login to Super Admin Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
              Hub Operations?{' '}
              <Link
                to="/admin/login"
                className="font-semibold text-[#168D45] hover:underline"
              >
                Go to Admin Login
              </Link>
            </div>
          </form>

          {forgotOpen && (
            <div className="mt-4 rounded-xl border border-purple-400/30 bg-purple-900/60 p-4 text-xs text-purple-100">
              <p className="font-semibold">Governance Recovery Simulation</p>
              <p className="mt-1 text-purple-200">
                In production, a hardware-key or email verification link is sent to{' '}
                <strong>{email}</strong>.
              </p>
              <button
                onClick={() => {
                  setForgotOpen(false);
                  showToast({
                    type: 'info',
                    title: 'Recovery Email Sent (Demo)',
                    message: `Verification instructions dispatched to ${email}.`,
                  });
                }}
                className="mt-2 font-semibold text-emerald-300 underline"
              >
                Send Demo Recovery Notification
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
