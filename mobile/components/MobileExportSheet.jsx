'use client';

import { useState } from 'react';
import GlassSheet from './GlassSheet';
import MobileDatePicker from './MobileDatePicker';
import { pop } from '../hooks/pop';

const SAMPLE_REPORTS = [
  { id: 'sales', title: 'Sales', color: '#3649a8', needsDates: true },
  { id: 'payments', title: 'Payments', color: '#0f6b4f', needsDates: true },
  { id: 'customers', title: 'Customers', color: '#a9581a', needsDates: false },
  { id: 'dues', title: 'Dues', color: '#dc2626', needsDates: false },
];

function DownloadStatusSvg({ state }) {
  if (state === 'downloading') {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className="kx-dl-ring">
        <circle cx="12" cy="12" r="8.5" stroke="#fff" strokeOpacity="0.28" strokeWidth="2.6" />
        <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (state === 'downloaded') {
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path
          d="M5 12.5l4.5 4.5L19 7"
          stroke="#fff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="kai-draw"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <g className="kx-dl-arrow">
        <path d="M12 4v11m0 0-4-4m4 4 4-4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/**
 * MobileExportSheet — Master phone 3D report picker inside GlassSheet.
 * Tap any report tile -> reveals its filters (dates via MobileDatePicker) -> stateful animated SVG Download.
 */
export default function MobileExportSheet({
  open = true,
  reports = SAMPLE_REPORTS,
  manageHistory = true,
  onDownload,
  onClose,
}) {
  const [selected, setSelected] = useState(null);
  const [dates, setDates] = useState({ fromDate: '', toDate: '' });
  const [dlState, setDlState] = useState('download'); // 'download' | 'downloading' | 'downloaded'

  if (!open) return null;

  const runDownload = async () => {
    if (dlState === 'downloading') return;
    if (selected?.needsDates && (!dates.fromDate || !dates.toDate)) {
      pop.error('Select date range');
      return;
    }
    setDlState('downloading');
    try {
      await onDownload?.(selected.id, dates);
      setDlState('downloaded');
      pop.downloaded('PDF downloaded');
      window.setTimeout(() => setDlState('download'), 1800);
    } catch {
      setDlState('download');
      pop.error('Export failed');
    }
  };

  return (
    <GlassSheet
      title={selected ? selected.title : 'Export PDF'}
      manageHistory={manageHistory}
      onClose={() => {
        if (selected) {
          setSelected(null);
          return;
        }
        onClose?.();
      }}
      footer={
        selected ? (
          <button
            type="button"
            data-dl-state={dlState}
            disabled={dlState === 'downloading'}
            onClick={runDownload}
            aria-label={`Download ${selected.title} PDF`}
            className="kx-dl-btn flex-1 cursor-pointer"
          >
            <DownloadStatusSvg state={dlState} />
          </button>
        ) : null
      }
    >
      {!selected ? (
        <div className="grid grid-cols-2 gap-3.5">
          {reports.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                if (typeof navigator !== 'undefined') navigator.vibrate?.(6);
                setSelected(r);
                setDates({ fromDate: '', toDate: '' });
                setDlState('download');
              }}
              style={{ '--c': r.color, '--i': i }}
              className="kx-tile cursor-pointer"
            >
              <span className="kx-tile-icon">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                  <path d="M6 3h8l4 4v14H6V3Z" stroke="#fff" strokeWidth="2.1" strokeLinejoin="round" />
                  <path d="M9 13h6M9 17h4" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[18px] font-extrabold leading-tight">{r.title}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {selected.needsDates ? (
            <MobileDatePicker
              fromDate={dates.fromDate}
              toDate={dates.toDate}
              onChange={setDates}
            />
          ) : (
            <div className="kf-field bg-b-surface2">
              <p className="text-[15px] font-bold text-t-primary">Ready to export {selected.title} PDF</p>
            </div>
          )}
        </div>
      )}
    </GlassSheet>
  );
}
