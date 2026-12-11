'use client';

import { Call02Icon, Mail01Icon, Location01Icon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';

/**
 * DashboardFooter — Lightweight internal portal footer
 */
export function DashboardFooter({
  appName = 'Academix UI',
  version = 'v2.4.0',
  links = [
    { label: 'Documentation', href: '#docs' },
    { label: 'Privacy', href: '#privacy' },
    { label: 'Support', href: '#support' },
  ],
}) {
  return (
    <footer className="mt-8 pt-5 pb-4 border-t border-s-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-caption text-t-tertiary">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 font-medium text-t-secondary">
          <span className="size-2 rounded-full bg-[#289A48]" />
          All systems operational
        </span>
        <span>•</span>
        <span>
          © {new Date().getFullYear()} {appName}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="hover:text-t-primary transition-colors">
            {l.label}
          </a>
        ))}
        <span className="px-2 py-0.5 rounded-md bg-b-surface2 border border-s-subtle font-mono text-[11px]">
          {version}
        </span>
      </div>
    </footer>
  );
}

/**
 * PublicFooter — Rich Dark Marketing / Auth Portal Footer
 */
export function PublicFooter({
  brandName = 'Academix',
  description = 'Unified multi-tenant management platform with modern analytics, automated workflows, and role-based portals.',
  email = 'support@example.org',
  phone = '+1 (555) 234-5678',
  location = 'San Francisco, CA',
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#051d3a] text-white/70">
      {/* Brand Gradient Top Rail */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0B4D94] via-[#289A48] to-[#0B4D94]" />
      <div className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-[#289A48]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center size-10 rounded-2xl bg-[#0B4D94] text-white font-bold">
                {brandName.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {brandName}
                <span className="text-[#3DBE63]">.ui</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">{description}</p>
          </div>

          <nav className="space-y-4 lg:col-span-2" aria-label="Platform">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Platform</h4>
            <ul className="space-y-3 text-sm">
              {['Overview', 'Features', 'Pricing', 'Changelog'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-white/65 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-4 lg:col-span-3" aria-label="Portals">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Portals &amp; Access</h4>
            <ul className="space-y-3 text-sm">
              {['Admin Console', 'Member Workspace', 'Finance Portal', 'API Documentation'].map((item) => (
                <li key={item}>
                  <a href="#login" className="text-white/65 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Contact Support</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[#3DBE63]">
                  <HugeIcon icon={Call02Icon} size={17} tone="inherit" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase text-white/40">Helpline</p>
                  <a href={`tel:${phone}`} className="font-semibold text-white hover:text-[#3DBE63]">
                    {phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[#3DBE63]">
                  <HugeIcon icon={Mail01Icon} size={17} tone="inherit" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase text-white/40">Official Email</p>
                  <a href={`mailto:${email}`} className="text-white hover:text-[#3DBE63]">
                    {email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[#3DBE63]">
                  <HugeIcon icon={Location01Icon} size={17} tone="inherit" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase text-white/40">Headquarters</p>
                  <span className="text-white/80">{location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/45 sm:flex-row">
          <p>© {year} {brandName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <span className="text-white/15">•</span>
            <a href="#terms" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default DashboardFooter;

