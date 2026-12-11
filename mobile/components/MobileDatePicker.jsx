'use client';

import { useState } from 'react';
import {
  fromDateKey as fromKey,
  prettyDate,
  toDateKey as toKey,
} from '../hooks/mobileDateUtils';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function CalendarPopup({ value, min, max, allowClear, onPick, onClear }) {
  const [view, setView] = useState(() => {
    const d = value ? fromKey(value) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const year = view.getFullYear();
  const month = view.getMonth();
  const blanks = view.getDay();
  const count = new Date(year, month + 1, 0).getDate();

  return (
    <div className="kcal bg-b-surface2">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setView(new Date(year, month - 1, 1))}
          aria-label="Previous month"
          className="kcal-nav bg-b-surface1 cursor-pointer"
        >
          ‹
        </button>
        <span className="font-bold text-[15px]">
          {view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </span>
        <div className="flex items-center gap-1.5">
          {allowClear && value ? (
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 h-9 rounded-[10px] text-[12px] font-bold bg-b-surface1 text-t-secondary cursor-pointer"
            >
              All
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setView(new Date(year, month + 1, 1))}
            aria-label="Next month"
            className="kcal-nav bg-b-surface1 cursor-pointer"
          >
            ›
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-t-secondary mb-1">
        {DAYS.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: count }, (_, i) => {
          const key = toKey(new Date(year, month, i + 1));
          const blocked = (min && key < min) || (max && key > max);
          return (
            <button
              key={key}
              type="button"
              disabled={blocked}
              aria-pressed={key === value}
              onClick={() => onPick(key)}
              className="kcal-day cursor-pointer"
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * MobileDatePicker — Dual 3D From/To date range triggers with inline calendar rendered
 * inside GlassSheet (never clipped or hidden behind modal).
 */
export default function MobileDatePicker({
  fromDate = '',
  toDate = '',
  maxDate = '',
  allowClear = false,
  hasError = false,
  onChange,
}) {
  const [picking, setPicking] = useState(null); // null | 'from' | 'to'

  const toggle = (which) => {
    if (typeof navigator !== 'undefined') navigator.vibrate?.(5);
    setPicking((p) => (p === which ? null : which));
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          aria-expanded={picking === 'from'}
          onClick={() => toggle('from')}
          className={`kx-date bg-b-surface2 cursor-pointer ${hasError && !fromDate ? 'kf-err' : ''}`}
        >
          <span className="flex items-center gap-1.5 text-caption text-t-secondary">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
              <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            From
          </span>
          <span className="block mt-1 text-[14px] font-extrabold text-t-primary truncate">
            {prettyDate(fromDate)}
          </span>
        </button>

        <button
          type="button"
          aria-expanded={picking === 'to'}
          onClick={() => toggle('to')}
          className={`kx-date bg-b-surface2 cursor-pointer ${hasError && !toDate ? 'kf-err' : ''}`}
        >
          <span className="flex items-center gap-1.5 text-caption text-t-secondary">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
              <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            To
          </span>
          <span className="block mt-1 text-[14px] font-extrabold text-t-primary truncate">
            {prettyDate(toDate)}
          </span>
        </button>
      </div>

      {picking ? (
        <CalendarPopup
          value={picking === 'from' ? fromDate : toDate}
          min={picking === 'to' ? fromDate || undefined : undefined}
          max={picking === 'from' ? toDate || maxDate || undefined : maxDate || undefined}
          allowClear={allowClear}
          onClear={() => {
            onChange?.(picking === 'from' ? { fromDate: '', toDate } : { fromDate, toDate: '' });
            setPicking(null);
          }}
          onPick={(key) => {
            if (picking === 'from') onChange?.({ fromDate: key, toDate });
            else onChange?.({ fromDate, toDate: key });
            setPicking(null);
          }}
        />
      ) : null}
    </div>
  );
}
