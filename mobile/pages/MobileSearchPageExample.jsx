'use client';

import { useMemo, useRef, useState } from 'react';
import {
  Add01Icon,
  Cancel01Icon,
  Invoice01Icon,
  MoneyReceive01Icon,
  PackageIcon,
  Search01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../../icons/HugeIcon';
import MobileBottomBar from '../../layout/MobileBottomBar';
import MobilePagination from '../components/MobilePagination';

const fmt = (v) => (Number(v) || 0).toLocaleString();
const GREEN = 'text-[#0f6b4f] dark:text-[#34d399]';
const AMBER = 'text-[#a9581a] dark:text-[#fbbf24]';
const RED = 'text-[#dc2626] dark:text-[#f87171]';
const ROW = 'kcalm-row kres w-full flex items-center justify-between gap-2.5 bg-b-surface2';

const SAMPLE_ORDERS = [
  { id: 's-1', code: 'INV-1042', customerName: 'Alpha Heavy Transport', totalAmount: 48500, paidAmount: 48500 },
  { id: 's-2', code: 'INV-1041', customerName: 'Metro Earthmovers', totalAmount: 32000, paidAmount: 20000 },
];
const SAMPLE_CUSTOMERS = [
  { id: 'c-1', name: 'Alpha Heavy Transport', detail: 'Alpha Logistics', dueAmount: 45000 },
  { id: 'c-2', name: 'Metro Earthmovers', detail: '0300-5551234', dueAmount: 0 },
];
const SAMPLE_PRODUCTS = [
  { id: 'p-1', name: 'Hydraulic Pump Valve', detail: 'Hydraulics · 10x14 · PKR 18,500', stock: 24 },
  { id: 'p-2', name: 'Track Link Pin', detail: 'Undercarriage · CAT-320 · PKR 4,200', stock: 3 },
];

/**
 * MobileSearchPageExample — Sticky Search + 3-Button Directory Bar + Grouped Calm Results + Swipeable Pagination.
 * Header contract: main bottom-bar route -> hide left Back button.
 */
export default function MobileSearchPageExample({ onNavigate }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();
  const orders = useMemo(
    () => (q ? SAMPLE_ORDERS.filter((o) => o.code.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q)) : SAMPLE_ORDERS),
    [q]
  );
  const customers = useMemo(
    () => (q ? SAMPLE_CUSTOMERS.filter((c) => c.name.toLowerCase().includes(q) || c.detail.toLowerCase().includes(q)) : SAMPLE_CUSTOMERS),
    [q]
  );
  const products = useMemo(
    () => (q ? SAMPLE_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.detail.toLowerCase().includes(q)) : SAMPLE_PRODUCTS),
    [q]
  );

  const shortcuts = [
    { label: 'Customers', icon: UserGroupIcon, color: '#3649a8', to: '/customers' },
    { label: 'Orders', icon: Invoice01Icon, color: '#0f6b4f', to: '/orders' },
    { label: 'Products', icon: PackageIcon, color: '#a9581a', to: '/products' },
  ];

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))]">
      <main className="px-3 pt-2 space-y-4">
        {/* Sticky top search field */}
        <div className="sticky top-0 z-20 -mx-3 px-3 pt-2 pb-3 bg-b-surface1/95 backdrop-blur-md">
          <div className="kf-field ksearch bg-b-surface2">
            <HugeIcon icon={Search01Icon} size={19} className="shrink-0 text-t-secondary" />
            <input
              ref={inputRef}
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, product or INV-..."
              aria-label="Search customers, products or orders"
              className="h-11 w-full min-w-0 bg-transparent text-[16px] font-semibold text-t-primary placeholder:text-t-tertiary outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="size-11 shrink-0 grid place-items-center rounded-xl text-t-secondary cursor-pointer"
              >
                <HugeIcon icon={Cancel01Icon} size={18} tone="inherit" />
              </button>
            ) : null}
          </div>
        </div>

        {/* 3-button quick directory bar */}
        <nav className="grid grid-cols-3 gap-3 pb-1" aria-label="Quick browse sections">
          {shortcuts.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate?.(item.to)}
              style={{ '--c': item.color }}
              className="kshort bg-b-surface2 text-t-primary cursor-pointer"
            >
              <span className="kshort-icon">
                <HugeIcon icon={item.icon} size={21} tone="inherit" />
              </span>
              <span className="text-[13px] font-bold leading-none truncate max-w-full">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Grouped calm results */}
        <div className="space-y-5">
          {orders.length > 0 && (
            <section className="space-y-2" aria-label="Matched orders">
              <h2 className="px-1 text-caption font-bold uppercase tracking-wider text-t-secondary">
                Orders ({orders.length})
              </h2>
              {orders.map((s, i) => {
                const due = Math.max(0, s.totalAmount - s.paidAmount);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onNavigate?.(`/sales/${s.id}`)}
                    style={{ '--i': i }}
                    className={`${ROW} text-left cursor-pointer`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-extrabold text-t-primary truncate">{s.code}</span>
                      <span className="block text-[13px] text-t-secondary truncate">{s.customerName}</span>
                    </span>
                    <span className="shrink-0 text-right tabular-nums">
                      <span className="block text-[14px] font-extrabold text-t-primary">PKR {fmt(s.totalAmount)}</span>
                      <span className={`block text-[12px] font-bold ${due > 0 ? AMBER : GREEN}`}>
                        {due > 0 ? `Due ${fmt(due)}` : 'Paid'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </section>
          )}

          {customers.length > 0 && (
            <section className="space-y-2" aria-label="Matched customers">
              <h2 className="px-1 text-caption font-bold uppercase tracking-wider text-t-secondary">
                Customers ({customers.length})
              </h2>
              {customers.map((c, i) => (
                <div key={c.id} className={ROW} style={{ '--i': i }}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(`/customers/${c.id}`)}
                    className="min-h-11 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span className="block text-[15px] font-bold text-t-primary truncate">{c.name}</span>
                    <span className="block text-[13px] text-t-secondary truncate">{c.detail}</span>
                  </button>
                  <span className={`shrink-0 text-[13px] font-bold tabular-nums ${c.dueAmount > 0 ? AMBER : 'text-t-secondary'}`}>
                    {c.dueAmount > 0 ? `PKR ${fmt(c.dueAmount)}` : 'Clear'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(`/receive/${c.id}`)}
                    aria-label={`Receive payment from ${c.name}`}
                    className={`kmini size-11 shrink-0 grid place-items-center bg-b-surface1 cursor-pointer ${GREEN}`}
                  >
                    <HugeIcon icon={MoneyReceive01Icon} size={19} tone="inherit" />
                  </button>
                </div>
              ))}
            </section>
          )}

          {products.length > 0 && (
            <section className="space-y-2" aria-label="Matched products">
              <h2 className="px-1 text-caption font-bold uppercase tracking-wider text-t-secondary">
                Products ({products.length})
              </h2>
              {products.map((p, i) => (
                <div key={p.id} className={ROW} style={{ '--i': i }}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(`/products/${p.id}`)}
                    className="min-h-11 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span className="block text-[15px] font-bold text-t-primary truncate">{p.name}</span>
                    <span className="block text-[13px] text-t-secondary truncate">{p.detail}</span>
                  </button>
                  <span className={`shrink-0 text-[13px] font-bold tabular-nums ${p.stock <= 0 ? RED : p.stock < 5 ? AMBER : GREEN}`}>
                    {p.stock <= 0 ? 'Out' : `${p.stock} qty`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(`/stock/${p.id}`)}
                    aria-label={`Add stock to ${p.name}`}
                    className="kmini size-11 shrink-0 grid place-items-center bg-b-surface1 text-[#3649a8] dark:text-[#93c5fd] cursor-pointer"
                  >
                    <HugeIcon icon={Add01Icon} size={19} tone="inherit" />
                  </button>
                </div>
              ))}
            </section>
          )}

          <MobilePagination
            currentPage={page}
            totalPages={4}
            totalItems={48}
            pageSize={12}
            onPageChange={setPage}
            className="pt-2"
          />
        </div>
      </main>

      <MobileBottomBar
        activePath="/search"
        searchOpen
        onNavigate={onNavigate}
        onOpenSearch={() => inputRef.current?.focus()}
        onToggleNotifs={() => onNavigate?.('/notifications')}
        onToggleProfile={() => onNavigate?.('/profile')}
      />
    </div>
  );
}
