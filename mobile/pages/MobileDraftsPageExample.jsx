'use client';

import { useState } from 'react';
import PopHost from '../components/PopToast';
import { pop } from '../hooks/pop';

const SAMPLE_DRAFTS = [
  { id: 'd-1', kind: 'SALE', label: 'Order PKR 18,500 · Alpha Transport', ago: '4m ago', status: 'pending', color: '#a9581a' },
  { id: 'd-2', kind: 'PAYMENT', label: 'Receive PKR 5,000 · Metro Fleet', ago: '12m ago', status: 'failed', error: 'Timeout', color: '#dc2626' },
];

/**
 * MobileDraftsPageExample — Dedicated Phone Offline Drafts Queue (< 768px).
 * Header contract: Back button + Download SVG + Refresh SVG ONLY (NO Header Sync SVG here; Hero Card owns sync).
 * Body: Big 3D Tap-to-Sync Hero Card -> 3-Tile Filter Strip -> Flat 3D Draft Queue Cards.
 */
export default function MobileDraftsPageExample({ isOnline = true, onBack, onNavigate }) {
  const [drafts, setDrafts] = useState(SAMPLE_DRAFTS);
  const [filter, setFilter] = useState('all');
  const [downloading, setDownloading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const pendingCount = drafts.filter((d) => d.status === 'pending').length;
  const failedCount = drafts.filter((d) => d.status === 'failed').length;
  const unsynced = pendingCount + failedCount;
  const heroColor = !isOnline ? '#dc2626' : unsynced > 0 ? '#a9581a' : '#0f6b4f';

  const visible = drafts.filter((d) => (filter === 'all' ? true : d.status === filter));

  const triggerDownload = () => {
    setDownloading(true);
    window.setTimeout(() => {
      setDownloading(false);
      pop.downloaded('Offline snapshot updated');
    }, 800);
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-8">
      {/* Header: Back + Download SVG + Refresh SVG ONLY (no Sync SVG) */}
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
          <h1 className="truncate text-h6 font-bold text-t-primary">Drafts</h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={triggerDownload}
            disabled={!isOnline || downloading}
            aria-label="Download offline data"
            className="kprof-gear-btn size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <g className={downloading ? 'kdraft-dl-arrow' : ''}>
                <path d="M12 4v11m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              setRefreshing(true);
              window.setTimeout(() => setRefreshing(false), 500);
            }}
            aria-label="Refresh drafts"
            className="kprof-gear-btn size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={refreshing ? 'kai-spin' : ''}>
              <path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      <main className="px-3 space-y-4">
        {/* Big 3D Sync Hero Card */}
        <button
          type="button"
          onClick={() => {
            if (!isOnline) return pop.error('Offline');
            if (!unsynced) return pop.info('All synced');
            setDrafts([]);
            return pop.added(`${unsynced} synced`);
          }}
          style={{ '--c': heroColor }}
          className="kdraft-hero w-full min-h-[158px] text-left cursor-pointer"
        >
          <div className="relative z-10 w-full flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider text-white">
              <span className={`size-2 rounded-full bg-white ${isOnline ? 'kprof-live-dot' : ''}`} />
              {isOnline ? 'Online' : 'Offline'}
            </span>
            <span className="text-[11px] font-bold text-white/85">Today 02:15 PM</span>
          </div>

          <div className="relative z-10 mt-3 w-full flex items-end justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-[36px] font-extrabold text-white leading-none tabular-nums">{unsynced}</span>
                <span className="text-[12px] font-bold text-white/85">{unsynced === 1 ? 'draft' : 'drafts'}</span>
              </div>
              <h2 className="mt-1.5 text-[22px] font-extrabold text-white tracking-tight leading-none">
                {!isOnline ? 'Offline Mode' : unsynced > 0 ? 'Tap to Sync' : 'All Synced'}
              </h2>
            </div>

            <svg viewBox="0 0 92 78" width="88" height="74" fill="none" aria-hidden="true" className="shrink-0">
              <rect x="10" y="20" width="50" height="44" rx="11" fill="rgb(255 255 255 / 0.18)" />
              <rect x="19" y="12" width="50" height="44" rx="11" fill="rgb(255 255 255 / 0.32)" />
              <path d="M61 58H34a12 12 0 0 1-1.7-23.8A14 14 0 0 1 60.5 29a10.8 10.8 0 0 1 .5 29Z" fill="#fff" fillOpacity="0.95" />
              {unsynced > 0 ? (
                <g className="kprof-drafts-arrow">
                  <path d="M47 51V33m0 0-6.5 6.5M47 33l6.5 6.5" stroke="var(--c)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : (
                <path d="M38 43l5.5 5.5L56 36" stroke="var(--c)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </div>
        </button>

        {/* 3-Tile Filter Strip */}
        <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Filter drafts">
          {[
            { id: 'all', label: 'All', count: drafts.length, color: '#3649a8' },
            { id: 'pending', label: 'Pending', count: pendingCount, color: '#a9581a' },
            { id: 'failed', label: 'Failed', count: failedCount, color: '#dc2626' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              style={{ '--c': f.color }}
              className={`kdraft-filter-tile py-3 px-2.5 text-center cursor-pointer ${filter === f.id ? 'is-on text-white' : 'bg-b-surface2 text-t-primary'}`}
            >
              <span className="block text-[20px] font-extrabold leading-none tabular-nums">{f.count}</span>
              <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider opacity-85">{f.label}</span>
            </button>
          ))}
        </div>

        {/* Flat 3D Draft Queue Cards */}
        {visible.length === 0 ? (
          <div className="kdraft-empty rounded-[24px] bg-b-surface2 py-10 px-4 flex flex-col items-center text-center">
            <span className="size-14 rounded-2xl grid place-items-center text-white" style={{ background: '#0f6b4f' }}>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="mt-3 text-[16px] font-extrabold text-t-primary">All Clear</p>
          </div>
        ) : (
          <div className="space-y-3">
            {visible.map((d, i) => (
              <div key={d.id} style={{ '--i': i }} className="kdraft-row bg-b-surface2 flex items-center gap-3">
                <span className="kset-dev-icon size-11 shrink-0 rounded-[14px] grid place-items-center text-white" style={{ background: d.color }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-extrabold text-t-primary truncate">{d.label}</p>
                  <p className="text-[12px] font-semibold text-t-secondary tabular-nums">{d.ago}</p>
                  {d.error ? <p className="mt-0.5 text-[11px] font-bold text-[#dc2626] truncate">{d.error}</p> : null}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Sync draft"
                    onClick={() => {
                      setDrafts((p) => p.filter((x) => x.id !== d.id));
                      pop.added('Synced');
                    }}
                    className="kdraft-btn-sync size-11 grid place-items-center text-white cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
                      <path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 7.6 4.5 4.5 0 0 0 6.5 18Z" stroke="currentColor" strokeWidth="2" />
                      <path d="M12 15V10.5m0 0-2 2m2-2 2 2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Delete draft"
                    onClick={() => {
                      setDrafts((p) => p.filter((x) => x.id !== d.id));
                      pop.deleted('Draft deleted');
                    }}
                    className="kdraft-btn-del size-11 grid place-items-center text-white cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <PopHost />
    </div>
  );
}
