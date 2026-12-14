// The one sign-in page for the panel. The account's role (set by the Super Admin)
// decides which dashboard opens: Super Admin, Registration Admin or Admin.
import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, User, ShieldCheck, ClipboardList, Users, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';

export const homeFor = (role: UserRole) =>
  role === 'super-admin' ? '/super-admin/dashboard' : role === 'registration-admin' ? '/registration/dashboard' : '/admin/dashboard';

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

  const field = (
    id: string,
    label: string,
    icon: React.ElementType,
    input: React.InputHTMLAttributes<HTMLInputElement>,
    trailing?: React.ReactNode
  ) => {
    const Icon = icon;
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-slate-700">
          {label}
        </label>
        <div className="group relative">
          <Icon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0D642F]" />
          <input
            id={id}
            {...input}
            className={`h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 ${
              trailing ? 'pr-12' : 'pr-4'
            } text-[15px] text-slate-900 placeholder:text-slate-400 transition focus:border-[#168D45] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#168D45]/12`}
          />
          {trailing}
        </div>
      </div>
    );
  };

  const roles = [
    { icon: ShieldCheck, t: 'Super Admin', d: 'Oversees drivers, status, notifications and reports' },
    { icon: ClipboardList, t: 'Registration Admin', d: 'Takes new drivers through steps 1 to 6' },
    { icon: Users, t: 'Admin', d: 'Looks after hub drivers day to day' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F5] lg:grid lg:grid-cols-[1.1fr_1fr]">
      {/* ===== Brand scene (desktop) / header band (phone) ===== */}
      <section className="relative overflow-hidden bg-[#062912] text-white">
        {/* layered background */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,#14803F_0%,#0B5528_35%,#062912_75%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#F5A614]/20 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F5A614] via-[#FFD27A] to-[#F5A614]" />

        <div className="relative flex h-full flex-col px-6 pb-24 pt-8 sm:px-10 lg:px-14 lg:py-10">
          {/* top bar */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg ring-2 ring-[#F5A614]/70">
              <img src="/shishu-mandir-logo.jpg" alt="Shishu Mandir" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <p className="font-heading text-lg font-extrabold tracking-tight">Shishu Mandir</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5A614]">Women Auto Programme</p>
            </div>
          </div>

          {/* headline */}
          <div className="mt-8 lg:my-auto">
            <h2 className="font-heading text-[28px] font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[46px]">
              Driving women
              <br className="hidden sm:block" /> towards <span className="text-[#F5A614]">independence.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-emerald-50/80 lg:mt-5 lg:text-[15px]">
              The management panel for registering, supporting and tracking the lady auto drivers of Shishu Mandir.
            </p>
          </div>

          {/* who signs in here */}
          <div className="hidden gap-3 lg:grid lg:grid-cols-3">
            {roles.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-[#F5A614]" />
                <p className="mt-2 text-sm font-bold">{t}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-emerald-50/70">{d}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 hidden text-xs text-emerald-50/50 lg:block">
            © {new Date().getFullYear()} Shishu Mandir
          </p>
        </div>
      </section>

      {/* ===== Sign-in card ===== */}
      <section className="relative -mt-16 flex justify-center px-4 pb-10 sm:px-6 lg:mt-0 lg:items-center lg:px-12 lg:py-10">
        <div className="w-full max-w-[440px]">
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-20px_rgba(6,41,18,0.35)] ring-1 ring-slate-900/5">
            <div className="h-1.5 bg-gradient-to-r from-[#0D642F] via-[#168D45] to-[#F5A614]" />
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#0D642F] ring-1 ring-emerald-100">
                  {setupMode ? <KeyRound className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </span>
                <div>
                  <h1 className="font-heading text-2xl font-extrabold tracking-tight text-slate-900">
                    {setupMode ? 'Set up the panel' : 'Welcome back'}
                  </h1>
                  <p className="text-sm text-slate-500">
                    {setupMode ? 'Create the first Super Admin account' : 'Sign in to the management panel'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                {setupMode &&
                  field('name', 'Full name', User, {
                    required: true,
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: 'Your full name',
                    autoComplete: 'name',
                  })}

                {field('email', 'E-mail address', Mail, {
                  type: 'email',
                  required: true,
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  placeholder: 'you@example.com',
                  autoComplete: 'username',
                })}

                {field(
                  'password',
                  'Password',
                  Lock,
                  {
                    type: showPassword ? 'text' : 'password',
                    required: true,
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    placeholder: setupMode ? 'At least 8 characters' : 'Your password',
                    autoComplete: setupMode ? 'new-password' : 'current-password',
                  },
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                  </button>
                )}

                {setupMode &&
                  field('confirm', 'Confirm password', Lock, {
                    type: showPassword ? 'text' : 'password',
                    required: true,
                    value: confirm,
                    onChange: (e) => setConfirm(e.target.value),
                    placeholder: 'Type it again',
                    autoComplete: 'new-password',
                  })}

                {!setupMode && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setForgotOpen(!forgotOpen)}
                      className="text-[13px] font-semibold text-[#0D642F] hover:text-[#168D45] cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {forgotOpen && !setupMode && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
                    We will e-mail a reset link to <strong>{email || 'the e-mail typed above'}</strong>.{' '}
                    <button type="button" onClick={sendReset} className="font-bold underline cursor-pointer">
                      Send link
                    </button>
                  </div>
                )}

                {error && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D642F] to-[#168D45] text-[15px] font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
                >
                  {busy ? 'Please wait…' : setupMode ? 'Create account' : 'Sign in'}
                  {!busy && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
                </button>
              </form>

              <div className="mt-7 flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#168D45]" />
                <p className="text-xs leading-relaxed text-slate-600">
                  One sign-in for every role. Your dashboard opens by your account type.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-slate-500">
            No account yet? Ask the <span className="font-semibold text-slate-700">Super Admin</span> to create one.
          </p>
        </div>
      </section>
    </div>
  );
};
