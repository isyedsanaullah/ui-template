'use client';

import { useState } from 'react';
import MobileBottomBar from '../../layout/MobileBottomBar';
import MobilePagination from '../components/MobilePagination';
import PopHost from '../components/PopToast';
import { pop } from '../hooks/pop';

const SAMPLE_ALERTS = [
  { id: 'n-1', group: 'login', title: 'New login', detail: 'Chrome · Android 14', ago: '2m', unread: true, color: '#dc2626', canRevoke: true },
  { id: 'n-2', group: 'sale', title: 'Order created', detail: 'INV-1042 · Alpha Heavy Transport', ago: '18m', unread: true, color: '#3649a8', to: '/sales/s-1' },
  { id: 'n-3', group: 'stock', title: 'Low stock alert', detail: 'Track Link Pin · 3 remaining', ago: '1h', unread: false, color: '#a9581a', to: '/products/p-2' },
  { id: 'n-4', group: 'people', title: 'Payment received', detail: 'PKR 25,000 · Cash', ago: '3h', unread: false, color: '#0f6b4f', to: '/customers/c-1' },
];

const SVG_PATHS = {
  login: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3M12 14v3',
  sale: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  stock: 'M12 3l10 18H2zM12 10v4M12 17.5v.1',
  people: 'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  revoke: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM4 4l16 16',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  check: 'M5 13l4 4L19 7',
  checks: 'M2 13l4 4L16 7M12 16l1 1L23 7',
  refresh: 'M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5',
};

function AlertSvg({ name, size = 20, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className}>
      <path
        className="kni-draw"
        pathLength="1"
        d={SVG_PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * MobileNotificationsPageExample — Dedicated Full-Page Phone Alerts (< 768px).
 * Distinct 3D card shapes per alert type (.knc-login / .knc-sale / .knc-stock / .knc-people),
 * direct session Revoke button on login alerts, and swipeable pagination.
 */
export default function MobileNotificationsPageExample({ onNavigate }) {
  const [items, setItems] = useState(SAMPLE_ALERTS);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);

  const visible = filter === 'unread' ? items.filter((i) => i.unread) : items;

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    pop.info('All read');
  };

  const clearRead = () => {
    setItems((prev) => prev.filter((i) => i.unread));
    pop.deleted('Read alerts cleared');
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))]">
      <header className="px-3 h-16 flex items-center justify-between gap-2">
        <h1 className="text-h6 font-bold text-t-primary">Alerts</h1>
      </header>

      <main className="px-3 space-y-4">
        {/* Sticky filter & SVG quick bar */}
        <div className="sticky top-0 z-20 -mx-3 px-3 pt-2 pb-3 flex items-center gap-2 bg-b-surface1/95 backdrop-blur-md">
          {['all', 'unread'].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`kf-key knb-pill capitalize cursor-pointer ${
                filter === f ? 'kf-on' : 'bg-b-surface2 text-t-primary'
              }`}
            >
              {f}
            </button>
          ))}
          <span className="flex-1" />
          <button
            type="button"
            aria-label="Refresh alerts"
            onClick={() => pop.info('Up to date')}
            className="kmini size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
          >
            <AlertSvg name="refresh" />
          </button>
          {items.some((i) => i.unread) && (
            <button
              type="button"
              aria-label="Mark all read"
              onClick={markAllRead}
              className="kmini size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
            >
              <AlertSvg name="checks" />
            </button>
          )}
          {items.some((i) => !i.unread) && (
            <button
              type="button"
              aria-label="Clear read alerts"
              onClick={clearRead}
              className="kmini size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
            >
              <AlertSvg name="trash" />
            </button>
          )}
        </div>

        <div className="space-y-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className={`knc knc-${item.group} bg-b-surface2 ${item.unread ? 'is-unread' : ''}`}
              style={{ '--c': item.color }}
            >
              <button
                type="button"
                onClick={() => item.to && onNavigate?.(item.to)}
                className="w-full min-h-11 flex items-start gap-3 text-left cursor-pointer"
              >
                <span className="knc-badge">
                  <AlertSvg name={item.group} size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-t-primary">{item.title}</span>
                  <span className="block text-[13px] text-t-secondary line-clamp-2">{item.detail}</span>
                </span>
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-t-secondary tabular-nums">
                  {item.unread && <span className="knc-dot" aria-label="Unread" />}
                  {item.ago}
                </span>
              </button>

              <div className="mt-2 flex justify-end gap-2.5">
                {item.canRevoke && (
                  <button
                    type="button"
                    aria-label="Revoke session"
                    onClick={() => {
                      setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false, canRevoke: false } : x)));
                      pop.deleted('Session revoked');
                    }}
                    style={{ color: '#dc2626' }}
                    className="kmini size-11 grid place-items-center bg-b-surface1 cursor-pointer"
                  >
                    <AlertSvg name="revoke" />
                  </button>
                )}
                {item.unread && (
                  <button
                    type="button"
                    aria-label="Mark read"
                    onClick={() => setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false } : x)))}
                    className="kmini size-11 grid place-items-center bg-b-surface1 text-t-secondary cursor-pointer"
                  >
                    <AlertSvg name="check" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Delete alert"
                  onClick={() => {
                    setItems((prev) => prev.filter((x) => x.id !== item.id));
                    pop.deleted('Alert removed');
                  }}
                  className="kmini size-11 grid place-items-center bg-b-surface1 text-t-secondary cursor-pointer"
                >
                  <AlertSvg name="trash" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <MobilePagination currentPage={page} totalPages={2} onPageChange={setPage} className="pt-2" />
      </main>

      <MobileBottomBar
        activePath="/notifications"
        notifOpen
        unreadCount={items.filter((i) => i.unread).length}
        onNavigate={onNavigate}
        onOpenSearch={() => onNavigate?.('/search')}
        onToggleProfile={() => onNavigate?.('/profile')}
      />
      <PopHost />
    </div>
  );
}
