'use client';

import { useState } from 'react';
import { ConfirmIcon, IconActionButton, SpinnerIcon } from '../components/ActionIcons';
import GlassSheet from '../components/GlassSheet';
import PopHost from '../components/PopToast';
import { formatBytes } from '../hooks/formatBytes';
import { pop } from '../hooks/pop';

const SAMPLE_SESSIONS = [
  { id: 's-1', kind: 'Mobile', ago: 'Now', isCurrent: true },
  { id: 's-2', kind: 'Desktop', ago: '2h ago', isCurrent: false },
];

const RANGE_BYTES = {
  '1y': 142_000_000,
  '2y': 286_000_000,
  all: 1_180_000_000,
};

/**
 * MobileSettingsPageExample — Dedicated Phone Settings & Devices (< 768px).
 * Header contract: Back button + Single animated Refresh SVG button ONLY (no Sync, no duplicate Refresh).
 * Body: No Appearance, no Account/Role summary, no IP addresses, no nested sub-boxes.
 * SVG-first 3D tiles (Profile, Password, Photo, Shop) + flat 3D Device cards with working Revoke.
 */
export default function MobileSettingsPageExample({ isAdmin = true, onBack, onNavigate }) {
  const [sessions, setSessions] = useState(SAMPLE_SESSIONS);
  const [refreshing, setRefreshing] = useState(false);
  const [sheet, setSheet] = useState(null); // null | 'profile' | 'password'
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex@core.app');
  const [range, setRange] = useState('1y');
  const [dlPct, setDlPct] = useState(null);
  const [storedBytes, setStoredBytes] = useState(64_000_000);

  const tiles = [
    { id: 'profile', label: 'Profile', color: '#3649a8', path: 'M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 19.5c1.3-3 3.9-4.5 7-4.5s5.7 1.5 7 4.5', onClick: () => setSheet('profile') },
    { id: 'password', label: 'Password', color: '#a9581a', path: 'M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3', onClick: () => setSheet('password') },
    ...(isAdmin
      ? [
          { id: 'photo', label: 'Photo', color: '#0f6b4f', path: 'M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.2-2h4.6l1.2 2h2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9ZM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', onClick: () => pop.info('Pick portrait') },
          { id: 'shop', label: 'Shop', color: '#713478', path: 'M4 10h16v9H4zM3 10l1.5-5h15L21 10M9.5 19v-5h5v5', onClick: () => pop.info('Shop editor') },
        ]
      : []),
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      pop.info('Devices refreshed');
    }, 600);
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-8">
      {/* Header: Back + Single Animated Refresh SVG ONLY */}
      <header className="px-3 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => (onBack ? onBack() : onNavigate?.('/profile'))}
            aria-label="Go back"
            className="flex items-center justify-center size-10 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary shrink-0 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <h1 className="truncate text-h6 font-bold text-t-primary">Settings</h1>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          aria-label="Refresh settings"
          className="kprof-gear-btn size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={refreshing ? 'kai-spin' : ''}>
            <path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      <main className="px-3 space-y-5">
        <div className="grid grid-cols-2 gap-3" role="group" aria-label="Account settings">
          {tiles.map((t, i) => (
            <button key={t.id} type="button" onClick={t.onClick} style={{ '--c': t.color, '--i': i }} className="kset-tile min-h-[104px] text-left cursor-pointer">
              <span className="kset-tile-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
                  <path d={t.path} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="mt-2.5 block text-[17px] font-extrabold text-white leading-none">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Offline Device Data Range & Download */}
        <section className="space-y-2.5" aria-label="Offline device data">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-caption font-bold uppercase tracking-wider text-t-secondary">
              Offline Data
            </h2>
            <span className="text-[11px] font-bold text-t-secondary tabular-nums">
              Stored {formatBytes(storedBytes)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Sales and payment history range">
            {[
              { id: '1y', label: '1 Year' },
              { id: '2y', label: '2 Years' },
              { id: 'all', label: 'All' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={range === opt.id}
                disabled={dlPct !== null}
                onClick={() => setRange(opt.id)}
                className={`kf-key !min-h-[44px] !py-2 text-[13px] font-extrabold cursor-pointer ${
                  range === opt.id ? 'kf-on' : 'bg-b-surface2 text-t-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="kset-dev bg-b-surface2 space-y-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-t-tertiary">Able to download</p>
              <p className="text-[20px] font-extrabold text-t-primary tabular-nums leading-tight mt-0.5">
                {formatBytes(RANGE_BYTES[range])}
              </p>
              <p className="text-[11px] font-semibold text-t-secondary tabular-nums mt-0.5">
                All products · All customers · Profile photo
              </p>
            </div>

            {dlPct !== null && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px] font-bold">
                  <span className="text-t-secondary">Downloading offline data…</span>
                  <span className="text-[#3649a8] dark:text-[#93c5fd] tabular-nums">{dlPct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-b-surface1 overflow-hidden">
                  <div className="h-full rounded-full bg-[#3649a8] transition-all duration-300" style={{ width: `${dlPct}%` }} />
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={dlPct !== null}
              onClick={() => {
                setDlPct(25);
                window.setTimeout(() => setDlPct(68), 350);
                window.setTimeout(() => {
                  setDlPct(null);
                  setStoredBytes(RANGE_BYTES[range]);
                  pop.downloaded('Offline data saved');
                }, 750);
              }}
              style={{ '--c': '#3649a8', '--i': 0 }}
              className="kset-tile !min-h-[52px] !py-2.5 w-full flex items-center justify-center gap-2.5 text-white cursor-pointer disabled:opacity-55"
            >
              {dlPct !== null ? (
                <SpinnerIcon />
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
                  <path d="M12 4v11m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <span className="text-[15px] font-extrabold tabular-nums">
                {dlPct !== null ? `Downloading ${dlPct}%` : 'Download Now'}
              </span>
            </button>
          </div>
        </section>

        {/* Flat 3D Device List (No IP, simple type & last active) */}
        <section className="space-y-2.5" aria-label="Active devices">
          <h2 className="px-1 text-caption font-bold uppercase tracking-wider text-t-secondary">
            Devices ({sessions.length})
          </h2>
          {sessions.map((s) => (
            <div key={s.id} className="kset-dev bg-b-surface2 flex items-center gap-3">
              <span className="kset-dev-icon size-11 shrink-0 rounded-[14px] grid place-items-center text-white" style={{ background: s.isCurrent ? '#0f6b4f' : '#3649a8' }}>
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                  {s.kind === 'Desktop' ? (
                    <>
                      <rect x="3" y="4" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
                      <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <rect x="6.5" y="2.5" width="11" height="19" rx="3" stroke="currentColor" strokeWidth="2.1" />
                      <path d="M10.5 18h3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                    </>
                  )}
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[15px] font-extrabold text-t-primary">{s.kind}</span>
                  {s.isCurrent ? <span className="kprof-live-dot size-2 rounded-full bg-[#0f6b4f] dark:bg-[#34d399]" /> : null}
                </div>
                <p className="text-[12px] font-semibold text-t-secondary tabular-nums">{s.ago}</p>
              </div>
              {s.isCurrent ? (
                <span className="size-11 grid place-items-center text-[#0f6b4f] dark:text-[#34d399]" aria-label="This device">
                  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              ) : (
                <button
                  type="button"
                  aria-label={`Log out ${s.kind} device`}
                  onClick={() => {
                    setSessions((p) => p.filter((x) => x.id !== s.id));
                    pop.deleted('Device logged out');
                  }}
                  className="kset-revoke size-11 shrink-0 grid place-items-center text-white cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
                    <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M9 12h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </section>
      </main>

      {sheet === 'profile' ? (
        <GlassSheet
          title="Edit Profile"
          manageHistory={false}
          onClose={() => setSheet(null)}
          footer={<IconActionButton label="Save profile" variant="primary" icon={<ConfirmIcon />} onClick={() => { setSheet(null); pop.added('Profile updated'); }} className="flex-1" />}
        >
          <div className="space-y-4">
            <div className="kf-field bg-b-surface2">
              <span className="block text-caption text-t-secondary">Full name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full bg-transparent text-[17px] font-bold outline-none" />
            </div>
            <div className="kf-field bg-b-surface2">
              <span className="block text-caption text-t-secondary">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full bg-transparent text-[16px] font-semibold outline-none" />
            </div>
          </div>
        </GlassSheet>
      ) : null}

      {sheet === 'password' ? (
        <GlassSheet
          title="Password"
          manageHistory={false}
          onClose={() => setSheet(null)}
          footer={<IconActionButton label="Save password" variant="primary" icon={<ConfirmIcon />} onClick={() => { setSheet(null); pop.added('Password updated'); }} className="flex-1" />}
        >
          <div className="space-y-4">
            <div className="kf-field bg-b-surface2">
              <span className="block text-caption text-t-secondary">Current password</span>
              <input type="password" placeholder="••••••" className="mt-1 w-full bg-transparent text-[16px] font-bold outline-none" />
            </div>
            <div className="kf-field bg-b-surface2">
              <span className="block text-caption text-t-secondary">New password</span>
              <input type="password" placeholder="Min 6 characters" className="mt-1 w-full bg-transparent text-[16px] font-bold outline-none" />
            </div>
          </div>
        </GlassSheet>
      ) : null}

      <PopHost />
    </div>
  );
}
