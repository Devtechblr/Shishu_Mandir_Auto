// The one sign-in page for the panel. The account's role (set by the Super Admin)
// decides which dashboard opens: Super Admin, Registration Admin or Admin.
import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, User, ShieldCheck, ClipboardList, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';

export const homeFor = (role: UserRole) =>
  role === 'super-admin' ? '/super-admin/dashboard' : role === 'registration-admin' ? '/registration/dashboard' : '/admin/dashboard';

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-[#168D45] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168D45]/20';
const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5';

export const LoginPage: React.FC = () => {
  const { login, showToast, session, authReady, ownerExists, setupOwner, resetPassword } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  // First-time setup: shown only while no Super Admin exists yet
  const [setupMode, setSetupMode] = useState(false);
  const [name, setName] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => {
    ownerExists()
      .then((exists) => setSetupMode(!exists))
      .catch(() => setSetupMode(false));
  }, []);

  if (authReady && session) return <Navigate to={homeFor(session.role)} replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (setupMode) {
      if (password.length < 8) return setError('Use a password of at least 8 characters.');
      if (password !== confirm) return setError('Passwords do not match.');
    }
    setBusy(true);
    try {
      if (setupMode) {
        await setupOwner(name, email, password);
        showToast({ type: 'success', title: 'Super Admin account created', message: 'Welcome to the Shishu Mandir panel.' });
        navigate(homeFor('super-admin'));
      } else {
        navigate(homeFor(await login(email, password)));
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const sendReset = async () => {
    if (!email) return setError('Type your e-mail above first.');
    try {
      await resetPassword(email);
      setForgotOpen(false);
      showToast({ type: 'info', title: 'Reset link sent', message: `If ${email} has an account, a reset link is on its way.` });
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      {/* Brand side */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#083D1C] via-[#0D642F] to-[#062912] p-12 text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F5A614]/15 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1 shadow-md">
            <img src="/shishu-mandir-logo.jpg" alt="Shishu Mandir" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="font-heading text-lg font-bold leading-tight">Shishu Mandir</p>
            <p className="text-xs text-emerald-100/80">Women Auto Driver Programme</p>
          </div>
        </div>
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5A614]">Management Panel</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight">
            One sign-in for
            <br />
            every team member.
          </h2>
          <p className="mt-4 max-w-md text-sm text-emerald-100/85">
            Sign in with the e-mail your account was created with. The panel opens the right workspace for your role.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              { icon: ShieldCheck, t: 'Super Admin', d: 'Overview, drivers, status, notifications, reports' },
              { icon: ClipboardList, t: 'Registration Admin', d: 'New applications, steps 1 to 6, auto allotment' },
              { icon: Users, t: 'Admin', d: 'Hub drivers and daily operations' },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F5A614]">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-semibold">{t}</span>
                  <span className="block text-xs text-emerald-100/75">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-emerald-100/60">© {new Date().getFullYear()} Shishu Mandir</p>
      </div>

      {/* Form side */}
      <div className="flex flex-col justify-center px-4 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center lg:text-left">
            <div className="mx-auto mb-4 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-md ring-2 ring-[#F5A614]/60 lg:hidden">
              <img src="/shishu-mandir-logo.jpg" alt="Shishu Mandir" className="h-full w-full object-contain" />
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              {setupMode ? 'Create the Super Admin account' : 'Sign in'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {setupMode
                ? 'First-time setup. This account will create the other admin accounts.'
                : 'Shishu Mandir Women Auto Driver Management System'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {setupMode && (
              <div>
                <label className={labelClass}>Your full name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={inputClass} />
                </div>
              </div>
            )}

            <div>
              <label className={labelClass}>E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={setupMode ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {setupMode ? (
              <div>
                <label className={labelClass}>Confirm password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Re-enter the password"
                    className={inputClass}
                  />
                </div>
              </div>
            ) : (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setForgotOpen(!forgotOpen)}
                  className="text-sm font-medium text-[#0D642F] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {forgotOpen && !setupMode && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <p>
                  We will e-mail a reset link to <strong>{email || 'the e-mail typed above'}</strong>.
                </p>
                <button type="button" onClick={sendReset} className="mt-1.5 font-semibold underline cursor-pointer">
                  Send reset link
                </button>
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D642F] px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0B5528] disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Please wait…' : setupMode ? 'Create Super Admin account' : 'Sign in'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            No account? Ask the Super Admin to create one for you.
          </p>
        </div>
      </div>
    </div>
  );
};
