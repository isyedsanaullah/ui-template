'use client';

import { useState } from 'react';
import { CancelIcon, ConfirmIcon, IconActionButton } from '../components/ActionIcons';
import GlassSheet from '../components/GlassSheet';
import MobileAccordionCard from '../components/MobileAccordionCard';
import PopHost from '../components/PopToast';
import { pop } from '../hooks/pop';

const fmt = (v) => (Number(v) || 0).toLocaleString();

const SAMPLE_RECORD = {
  id: 'sale-1041',
  code: 'INV-1041',
  customer: { id: 'c1', name: 'Alpha Heavy Transport', company: 'Alpha Logistics Pvt' },
  method: 'Cash',
  soldBy: 'Umer Staff',
  saleDate: 'Dec 10, 2026',
  dueDate: 'Dec 20, 2026',
  totalAmount: 35000,
  paidAmount: 15000,
  items: [
    { key: 'i1', title: 'Hydraulic Pump Valve', subtitle: '10x14 Heavy Duty', price: 15000, qty: 2, custom: false },
    { key: 'i2', title: 'Custom Gasket Kit', subtitle: '5mm Reinforced', price: 2500, qty: 2, custom: true },
  ],
};

/**
 * MobileDetailPageExample — Dedicated Phone Detail View (< 768px).
 * Header contract: Back button + Invoice Download SVG + Edit SVG ONLY (no Sync, no Refresh).
 * Body: Customer 3D card -> Single-open MobileAccordionCard items -> Status-colored Payment 3D card -> Metadata card -> Bottom Delete + confirm GlassSheet.
 */
export default function MobileDetailPageExample({ record = SAMPLE_RECORD, onBack, onNavigate }) {
  const [expandedKey, setExpandedKey] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const dueAmount = Math.max(0, record.totalAmount - record.paidAmount);
  const isPaid = dueAmount === 0;
  const isPartial = !isPaid && record.paidAmount > 0;
  const payColor = isPaid ? '#0f6b4f' : isPartial ? '#a9581a' : '#dc2626';

  const metaTiles = [
    { label: 'Method', value: record.method },
    { label: 'Sold By', value: record.soldBy },
    { label: 'Sale Date', value: record.saleDate },
    ...(!isPaid && record.dueDate ? [{ label: 'Due Date', value: record.dueDate }] : []),
  ];

  const handleDownload = () => {
    setDownloading(true);
    window.setTimeout(() => {
      setDownloading(false);
      pop.downloaded('Invoice downloaded');
    }, 650);
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-6">
      {/* Header: Back + Title + Download SVG + Edit SVG ONLY */}
      <header className="px-3 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => (onBack ? onBack() : onNavigate?.('/sales'))}
            aria-label="Go back"
            className="flex items-center justify-center size-10 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary shrink-0 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <h1 className="truncate text-h6 font-bold text-t-primary">{record.code}</h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            aria-label="Download invoice"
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
            onClick={() => onNavigate?.(`/sales/${record.id}/edit`)}
            aria-label="Edit record"
            className="kprof-gear-btn size-11 grid place-items-center bg-b-surface2 text-t-primary cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
              <path d="M4 20h4l10.5-10.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      <main className="px-3 space-y-4">
        {/* 1. Customer 3D card (Name + Company only; taps navigate to profile) */}
        <button
          type="button"
          onClick={() => onNavigate?.(`/customers/${record.customer.id}`)}
          className="ksd-cust w-full bg-b-surface2 flex items-center gap-3.5 text-left cursor-pointer"
        >
          <span className="kset-dev-icon size-12 shrink-0 rounded-[15px] grid place-items-center text-white" style={{ background: '#3649a8' }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="2.1" />
              <path d="M5 19.5c1.3-3 3.9-4.5 7-4.5s5.7 1.5 7 4.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[17px] font-extrabold text-t-primary truncate">{record.customer.name}</span>
            {record.customer.company ? (
              <span className="block text-[13px] font-semibold text-t-secondary truncate">{record.customer.company}</span>
            ) : null}
          </span>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" className="shrink-0 text-t-secondary">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* 2. Single-open accordion product cards */}
        <div className="space-y-2.5" aria-label="Line items">
          {record.items.map((item) => (
            <MobileAccordionCard
              key={item.key}
              itemKey={item.key}
              expanded={expandedKey === item.key}
              onToggle={setExpandedKey}
              title={item.title}
              subtitle={item.subtitle}
              accent={item.custom ? '#713478' : '#3649a8'}
              details={[
                { label: 'Price', value: `PKR ${fmt(item.price)}` },
                { label: 'Qty', value: item.qty },
                { label: 'Total', value: `PKR ${fmt(item.price * item.qty)}` },
              ]}
            />
          ))}
        </div>

        {/* 3. Payment Detail 3D Card */}
        <section className="ksd-pay" style={{ '--c': payColor }} aria-label="Payment detail">
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider text-white">
              {isPaid ? 'Paid' : isPartial ? 'Partial' : 'Unpaid'}
            </span>
            <span className="size-10 rounded-[13px] bg-white/20 grid place-items-center text-white">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
                {isPaid ? (
                  <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <>
                    <rect x="3" y="6" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
                    <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="2.1" />
                  </>
                )}
              </svg>
            </span>
          </div>

          <div className="relative z-10 mt-3">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-white/80">Total Amount</span>
            <p className="mt-0.5 text-[30px] font-extrabold text-white leading-tight tabular-nums">
              PKR {fmt(record.totalAmount)}
            </p>
          </div>

          {!isPaid ? (
            <div className={`relative z-10 mt-3.5 grid gap-2.5 ${isPartial ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {isPartial ? (
                <div className="rounded-[14px] bg-white/18 px-3 py-2">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-white/80">Paid</span>
                  <span className="block mt-0.5 text-[15px] font-extrabold text-white tabular-nums">
                    PKR {fmt(record.paidAmount)}
                  </span>
                </div>
              ) : null}
              <div className="rounded-[14px] bg-white/18 px-3 py-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-white/80">Due Remaining</span>
                <span className="block mt-0.5 text-[15px] font-extrabold text-white tabular-nums">
                  PKR {fmt(dueAmount)}
                </span>
              </div>
            </div>
          ) : null}
        </section>

        {/* 4. Metadata Grid */}
        <section className="ksd-meta bg-b-surface2 rounded-[20px] p-3.5 grid grid-cols-2 gap-2.5" aria-label="Record details">
          {metaTiles.map((t) => (
            <div key={t.label} className="kprof-device-tile bg-b-surface1 rounded-[14px] px-3 py-2 min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-t-tertiary">{t.label}</span>
              <span className="block mt-0.5 text-[13px] font-bold text-t-primary truncate tabular-nums">{t.value}</span>
            </div>
          ))}
        </section>

        {/* 5. Bottom Delete 3D Button */}
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="kprof-signout min-h-[52px] w-full flex items-center justify-center gap-2.5 px-4 text-white cursor-pointer"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
            <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[15px] font-extrabold tracking-tight">Delete Sale</span>
        </button>
      </main>

      {confirmDelete ? (
        <GlassSheet
          title="Delete Sale"
          manageHistory={false}
          onClose={() => setConfirmDelete(false)}
          footer={
            <>
              <IconActionButton label="Cancel delete" variant="neutral" icon={<CancelIcon />} onClick={() => setConfirmDelete(false)} />
              <IconActionButton
                label="Confirm delete"
                variant="danger"
                icon={<ConfirmIcon />}
                onClick={() => {
                  setConfirmDelete(false);
                  pop.deleted('Sale deleted');
                  onNavigate?.('/sales');
                }}
                className="flex-1"
              />
            </>
          }
        >
          <div className="kf-field bg-b-surface2 space-y-1">
            <p className="text-[17px] font-extrabold text-t-primary">{record.code}</p>
            <p className="text-[14px] font-semibold text-t-secondary">Delete this record and restore deducted stock?</p>
          </div>
        </GlassSheet>
      ) : null}

      <PopHost />
    </div>
  );
}
