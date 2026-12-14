import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, UserCog, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminLoginPage: React.FC<{ role?: 'admin' | 'registration-admin' }> = ({ role = 'admin' }) => {
  const { login, showToast, session, resetPassword } = useApp();
  const isReg = role === 'registration-admin';
  const home = isReg ? '/registration/dashboard' : '/admin/dashboard';
  const portalName = isReg ? 'Registration Portal' : 'Admin Operations Portal';
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (session?.role === role) return <Navigate to={home} replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(role, email, password);
      navigate(home);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0D642F] via-[#0B5528] to-[#073619] text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F5A614]/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#168D45]/25 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg">
            <img
              src="/shishu-mandir-logo.jpg"
              alt="Shishu Mandir Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-lg font-bold font-heading">Shishu Mandir</p>
            <p className="text-xs text-emerald-100/80">Women Auto Driver Management</p>
          </div>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-[#F5A614] border border-white/15">
            <UserCog className="h-3.5 w-3.5" />
            {portalName}
          </span>
          <h2 className="text-3xl font-extrabold leading-tight font-heading">
            Empowering Safe &amp; Reliable Women-Led Mobility.
          </h2>
          <p className="text-sm text-emerald-50/85 leading-relaxed">
            Register women auto drivers, verify onboarding documents, track hub attendance,
            and coordinate approvals seamlessly with Super Admin governance.
          </p>
          <div className="space-y-3 pt-2">
            {[
              'Structured driver onboarding & document checklist',
              'Real-time approval tracking with Super Admin',
              'Instant hub-wise & status Excel exports',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-emerald-50">
                <CheckCircle2 className="h-4 w-4 text-[#F5A614] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-emerald-100/60">
          © 2026 Shishu Mandir Foundation. Frontend Prototype.
        </p>
      </div>

      {/* Right Login Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8">
            <Link
              to="/"
              className="text-xs font-semibold text-[#0D642F] hover:text-[#168D45]"
            >
              ← Back to Portal Selection
            </Link>
            <div className="mt-4 mb-3 flex items-center gap-3 lg:hidden">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
                <img
                  src="/shishu-mandir-logo.jpg"
                  alt="Shishu Mandir Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900 font-heading">Shishu Mandir</p>
                <p className="text-xs text-slate-500">{portalName}</p>
              </div>
            </div>
            <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              {isReg ? 'Registration Admin Sign In' : 'Admin Sign In'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {isReg
                ? 'Sign in to register new lady drivers, step by step.'
                : 'Sign in to manage hub drivers, registrations, and reports.'}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {isReg ? 'Registration Admin Email' : 'Admin Email'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shishumandir.org"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-11 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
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
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-medium text-indigo-700 hover:text-indigo-900"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#168D45] px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0D642F] transition-all cursor-pointer disabled:opacity-60"
            >
              <span>{busy ? 'Signing in...' : isReg ? 'Login to Registration Portal' : 'Login to Admin Dashboard'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
              Looking for governance controls?{' '}
              <Link
                to="/super-admin/login"
                className="font-semibold text-[#0D642F] hover:underline"
              >
                Super Admin Login
              </Link>
            </div>
          </form>

          {forgotOpen && (
            <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-xs text-indigo-900">
              <p className="font-semibold">Reset your password</p>
              <p className="mt-1 text-indigo-800">
                We will e-mail a reset link to <strong>{email || 'the e-mail typed above'}</strong>.
              </p>
              <button
                onClick={async () => {
                  if (!email) return setError('Type your e-mail above first.');
                  try {
                    await resetPassword(email);
                    setForgotOpen(false);
                    showToast({ type: 'info', title: 'Reset link sent', message: `If ${email} has an account, a reset link is on its way.` });
                  } catch (err) {
                    setError((err as Error).message);
                  }
                }}
                className="mt-2 font-semibold underline"
              >
                Send reset link
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
