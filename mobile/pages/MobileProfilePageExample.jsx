'use client';

import MobileBottomBar from '../../layout/MobileBottomBar';
import { useTheme } from '../../theme/ThemeProvider';

/**
 * MobileProfilePageExample — Full-Height Phone Profile Hub (< 768px).
 * Header contract: No Back button (main tab), Settings & Devices animated SVG replacing Sync pill.
 * Vertical stack filling viewport: Horizontal Profile Card -> Current Device 2×2 Card -> Appearance Card -> Enlarged Offline Drafts Card -> Bottom Sign Out.
 */
export default function MobileProfilePageExample({
  user = { name: 'Alex Morgan', email: 'alex@core.app', role: 'admin', avatarUrl: '' },
  device = { name: 'Chrome on Android', os: 'Android 14', browser: 'Chrome', ip: '103.244.172.10', lastActive: 'Just now' },
  pendingDrafts = 2,
  isOnline = true,
  onNavigate,
  onSignOut,
}) {
  const { theme, setTheme } = useTheme();
  const initials = user.name?.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'U';
  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))]">
      {/* Header: Title + Animated Settings & Devices SVG (NO Back, NO Sync) */}
      <header className="px-3 h-16 flex items-center justify-between gap-2">
        <h1 className="text-h6 font-bold text-t-primary">Profile</h1>
        <button
          type="button"
          onClick={() => onNavigate?.('/settings')}
          aria-label="Settings and devices"
          className="kprof-gear-btn size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <rect x="3" y="4" width="11" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M7.5 17h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <g className="kprof-gear-spin-sm">
              <circle cx="17" cy="10" r="2.1" fill="none" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M17 5.8v1.1M17 13.1v1.1M12.8 10h1.1M20.1 10h1.1M14 7l.8.8M19.2 12.2l.8.8M20 7l-.8.8M14.8 12.2 14 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </button>
      </header>

      <main className="px-3">
        <div className="min-h-[calc(100dvh-10.5rem)] flex flex-col gap-4 pb-2">
          {/* 1. Horizontal 3D Profile Card */}
          <section className="kprof-hero rounded-[24px] bg-b-surface2 p-5" aria-label="Profile overview">
            <div className="flex items-center gap-4">
              <div className="kprof-avatar-ring size-[88px] shrink-0 rounded-full overflow-hidden bg-b-surface1 flex items-center justify-center">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.name} className="size-full object-cover" />
                ) : (
                  <span className="text-[26px] font-extrabold text-t-primary">{initials}</span>
                )}
              </div>
              <div className="min-w-0 flex-1 text-left">
                <h2 className="text-[21px] font-extrabold text-t-primary tracking-tight leading-tight truncate">
                  {user.name}
                </h2>
                <p className="mt-0.5 text-[13px] font-semibold text-t-secondary truncate">{user.email}</p>
                <span
                  className="mt-2.5 inline-flex items-center px-3 py-0.5 rounded-full text-[12px] font-extrabold capitalize text-white shadow-sm"
                  style={{ background: isAdmin ? '#3649a8' : '#0f6b4f' }}
                >
                  {user.role}
                </span>
              </div>
            </div>
          </section>

          {/* 2. 3D Current Device Card */}
          <section className="kprof-device rounded-[22px] bg-b-surface2 p-4" aria-label="Current device">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="kprof-device-icon size-11 shrink-0 rounded-[14px] grid place-items-center text-white">
                  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                    <rect x="6" y="2.5" width="12" height="19" rx="3" stroke="currentColor" strokeWidth="2.1" />
                    <path d="M10.5 18h3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-extrabold text-t-primary truncate leading-tight">{device.name}</h3>
                  <p className="text-[12px] font-semibold text-t-secondary">This device</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0f6b4f]/15 text-[#0f6b4f] dark:text-[#34d399] text-[11px] font-extrabold shrink-0">
                <span className="kprof-live-dot size-2 rounded-full bg-[#0f6b4f] dark:bg-[#34d399]" />
                Current
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              {[
                { label: 'OS', value: device.os },
                { label: 'Browser', value: device.browser },
                { label: 'IP Address', value: device.ip },
                { label: 'Last Active', value: device.lastActive },
              ].map((tile) => (
                <div key={tile.label} className="kprof-device-tile bg-b-surface1 rounded-[14px] px-3 py-2 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-t-tertiary">{tile.label}</span>
                  <span className="block mt-0.5 text-[13px] font-bold text-t-primary truncate tabular-nums">{tile.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Full-width Horizontal Appearance Card */}
          <section className="kprof-theme w-full flex items-center justify-between gap-3 rounded-[20px] bg-b-surface2 px-4 py-3.5" aria-label="Appearance settings">
            <div className="flex items-center gap-3 min-w-0">
              <span className="kprof-theme-icon size-10 shrink-0 rounded-[13px] grid place-items-center text-white" style={{ background: theme === 'dark' ? '#3649a8' : '#a9581a' }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  {theme === 'dark' ? (
                    <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                  ) : (
                    <>
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.2" />
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </>
                  )}
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[16px] font-extrabold text-t-primary leading-tight">Appearance</p>
                <p className="text-[12px] font-bold text-t-secondary capitalize">{theme} theme</p>
              </div>
            </div>

            <div role="group" aria-label="Theme appearance" className="kprof-seg bg-b-surface1 p-1 grid grid-cols-2 gap-1 shrink-0">
              {['light', 'dark'].map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={theme === id}
                  onClick={() => setTheme(id)}
                  className={`min-h-11 px-3.5 rounded-[12px] text-[13px] font-extrabold capitalize cursor-pointer transition-all ${
                    theme === id ? 'kprof-seg-on text-white' : 'text-t-secondary hover:text-t-primary'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </section>

          {/* 4. Enlarged 3D Offline Drafts Card */}
          <button
            type="button"
            onClick={() => onNavigate?.('/drafts')}
            style={{ '--c': pendingDrafts > 0 ? '#a9581a' : '#3649a8' }}
            className="kprof-drafts flex-1 w-full min-h-[154px] text-left cursor-pointer"
          >
            <div className="relative z-10 w-full flex items-center justify-between gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider text-white">
                {pendingDrafts > 0 ? `${pendingDrafts} Pending` : isOnline ? 'All Synced' : 'Offline Mode'}
              </span>
              <span aria-hidden="true" className="size-8 rounded-full bg-white/20 grid place-items-center text-white text-[15px] font-extrabold">→</span>
            </div>

            <div className="relative z-10 mt-4 w-full flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[34px] font-extrabold text-white leading-none tabular-nums">{pendingDrafts}</span>
                  <span className="text-[12px] font-bold text-white/85">saved locally</span>
                </div>
                <h3 className="mt-1.5 text-[23px] font-extrabold text-white tracking-tight leading-none">Offline Drafts</h3>
              </div>
              <svg viewBox="0 0 82 72" width="82" height="72" aria-hidden="true" className="shrink-0">
                <rect x="10" y="20" width="44" height="40" rx="9" fill="rgb(255 255 255 / 0.2)" />
                <rect x="18" y="13" width="44" height="40" rx="9" fill="rgb(255 255 255 / 0.34)" />
                <path d="M52 54H31a10.5 10.5 0 0 1-1.5-20.8A12.5 12.5 0 0 1 55 29a9.5 9.5 0 0 1-3 18.5Z" fill="#fff" fillOpacity="0.95" />
                <g className="kprof-drafts-arrow">
                  <path d="M42 47V32M36.5 37.5 42 32l5.5 5.5" fill="none" stroke="var(--c)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </svg>
            </div>
          </button>

          {/* 5. Bottom Sign Out Button */}
          <button
            type="button"
            onClick={() => onSignOut?.()}
            className="kprof-signout mt-auto min-h-[52px] w-full flex items-center justify-center gap-2.5 px-4 text-white cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
              <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path className="kprof-logout-arrow" d="M15 8l4 4-4 4M9 12h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[15px] font-extrabold tracking-tight">Sign Out</span>
          </button>
        </div>
      </main>

      <MobileBottomBar
        activePath="/profile"
        profileOpen
        pendingCount={pendingDrafts}
        avatarUrl={user.avatarUrl}
        initials={initials}
        onNavigate={onNavigate}
        onOpenSearch={() => onNavigate?.('/search')}
        onToggleNotifs={() => onNavigate?.('/notifications')}
        onToggleProfile={() => {}}
      />
    </div>
  );
}
