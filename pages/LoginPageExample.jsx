'use client';

import { useState } from 'react';
import {
  Mail01Icon,
  LockPasswordIcon,
  ViewIcon,
  ViewOffSlashIcon,
  SecurityCheckIcon,
  ArrowLeft01Icon,
  Home01Icon,
  Sun03Icon,
  Moon02Icon,
} from '@hugeicons/core-free-icons';
import ThemeProvider, { useTheme } from '../theme/ThemeProvider';
import { HugeIcon } from '../icons/HugeIcon';
import { Button } from '../components/Buttons';

const HIGHLIGHTS = ['Multi-Tenant', 'Analytics', 'Role Portals', 'Billing', 'Audit Trail', 'AI Ready'];

function LoginSplitView() {
  const { theme, toggleTheme } = useTheme();
  const [mode, setMode] = useState('credentials'); // 'credentials' | '2fa'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [otp, setOtp] = useState('');

  return (
    <div
      data-app="auth"
      data-theme={theme}
      className="grid min-h-dvh bg-b-surface1 text-t-primary lg:h-dvh lg:overflow-hidden lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
    >
      {/* LEFT: Brand Showcase Panel (Desktop) */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#072F5B] via-[#070b13] to-[#04070d] text-white lg:flex lg:flex-col lg:p-12">
        <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-[#2F6FB8]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-24 size-96 rounded-full bg-[#289A48]/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="flex items-center justify-center size-10 rounded-2xl bg-[#0B4D94] text-white font-bold">
            AC
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Academix<span className="text-[#3DBE63]">.ui</span>
          </span>
        </div>

        <div className="relative z-10 mt-auto space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            <HugeIcon icon={SecurityCheckIcon} size={15} tone="inherit" className="text-[#3DBE63]" />
            Smart Multi-Tenant Cloud
          </span>
          <h2 className="max-w-md text-4xl font-bold leading-tight tracking-tight">
            One Unified Portal for Every Workspace
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/70">
            Sign in with your verified credentials to access dashboards, billing, telemetry, and role-based workflows.
          </p>
          <ul className="flex flex-wrap gap-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/85">
                {item}
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Academix UI • Secure Access</p>
        </div>
      </aside>

      {/* RIGHT: Auth & 2FA Form */}
      <section className="relative flex flex-col overflow-y-auto bg-b-surface2">
        {/* Mobile Top Strip */}
        <div className="flex items-center justify-between gap-3 bg-[#072F5B] px-4 py-3 text-white lg:hidden">
          <span className="text-base font-extrabold">Academix<span className="text-[#3DBE63]">.ui</span></span>
          <a href="#home" className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold">
            <HugeIcon icon={Home01Icon} size={14} tone="inherit" /> Home
          </a>
        </div>

        {/* Theme Switcher Corner */}
        <div className="flex justify-end p-5 pb-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex items-center justify-center size-10 rounded-full bg-b-surface1 border border-s-subtle text-t-secondary hover:text-t-primary cursor-pointer"
          >
            <HugeIcon icon={theme === 'dark' ? Sun03Icon : Moon02Icon} size={18} tone="primary" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <div className="w-full max-w-[420px] space-y-6 animate-slide-up">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="label label-blue">
                  <HugeIcon icon={SecurityCheckIcon} size={14} tone="inherit" />
                  {mode === '2fa' ? 'Two-Factor Verification' : 'Sign-in Credentials'}
                </span>
                {mode === '2fa' && (
                  <button
                    type="button"
                    onClick={() => setMode('credentials')}
                    className="inline-flex items-center gap-1 text-caption font-semibold text-t-secondary hover:text-t-primary cursor-pointer"
                  >
                    <HugeIcon icon={ArrowLeft01Icon} size={14} /> Back
                  </button>
                )}
              </div>

              <h1 className="text-h4 text-t-primary">
                {mode === '2fa' ? 'Verify Your Identity' : 'Welcome back'}
              </h1>
              <p className="text-body-2 text-t-secondary">
                {mode === '2fa'
                  ? 'Enter the 6-digit code from your authenticator app.'
                  : 'Enter your email or username and password to continue.'}
              </p>
            </div>

            {mode === 'credentials' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMode('2fa');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block mb-2 text-button text-t-primary">Email or Username</label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                      <HugeIcon icon={Mail01Icon} size={18} />
                    </span>
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organization.org"
                      className="w-full h-12 pl-11 pr-4 rounded-full bg-b-surface1 border border-s-stroke2 text-body-2 text-t-primary outline-none focus:border-s-focus"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-button text-t-primary">Password</label>
                    <a href="#forgot" className="text-caption font-semibold text-[var(--accent-text)] hover:underline">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                      <HugeIcon icon={LockPasswordIcon} size={18} />
                    </span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-12 pl-11 pr-11 rounded-full bg-b-surface1 border border-s-stroke2 text-body-2 text-t-primary outline-none focus:border-s-focus"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-t-secondary hover:text-t-primary cursor-pointer"
                    >
                      <HugeIcon icon={showPass ? ViewOffSlashIcon : ViewIcon} size={18} />
                    </button>
                  </div>
                </div>

                <Button type="submit" variant="primary" fullWidth>
                  Sign In
                </Button>
              </form>
            ) : (
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full h-13 text-center font-mono text-xl font-bold tracking-[0.35em] rounded-full bg-b-surface1 border border-s-stroke2 text-t-primary outline-none focus:border-s-focus"
                />
                <Button type="submit" variant="primary" fullWidth disabled={otp.length !== 6}>
                  Verify &amp; Enter Console
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function LoginPageExample() {
  return (
    <ThemeProvider>
      <LoginSplitView />
    </ThemeProvider>
  );
}

