'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Add01Icon,
  Cancel01Icon,
  MoneyReceive01Icon,
  PackageIcon,
  Search01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { BottomSheet } from '../../components/BottomSheet';
import { SegmentedControl } from '../../components/SegmentedControl';
import { EmptyState } from '../../components/EmptyState';
import { HugeIcon } from '../../icons/HugeIcon';

const SAMPLE_CATALOG = [
  { id: 'p-1', name: 'Hydraulic Pump Valve', meta: 'Hydraulics • 10x14', priceLabel: 'PKR 18,500', badge: '24 in stock', badgeTone: 'green' },
  { id: 'p-2', name: 'Track Link Pin Assembly', meta: 'Undercarriage • CAT-320', priceLabel: 'PKR 4,200', badge: 'Low (3)', badgeTone: 'yellow' },
];

const SAMPLE_ACCOUNTS = [
  { id: 'c-1', name: 'Alpha Heavy Transport', meta: '0300-5551234', badge: 'Due PKR 45,000', badgeTone: 'yellow' },
  { id: 'c-2', name: 'Metro Earthmovers', meta: 'Fleet Account', badge: 'Balance Clear', badgeTone: 'green' },
];

const BADGE_CLASS = {
  green: 'label label-green !h-5 !text-[10px]',
  yellow: 'label label-yellow !h-5 !text-[10px]',
  red: 'label label-red !h-5 !text-[10px]',
  blue: 'label label-blue !h-5 !text-[10px]',
};

/**
 * MobileQuickSearchSheet — Reusable counter lookup BottomSheet (< 768px).
 * Provides instant catalog price/stock checks and account balance lookup with 1-tap quick actions.
 */
export function MobileQuickSearchSheet({
  open = false,
  manageHistory = true,
  onClose,
  items = SAMPLE_CATALOG,
  accounts = SAMPLE_ACCOUNTS,
  loading = false,
  onItemPress,
  onItemAction,
  itemActionLabel = 'Stock',
  onAccountPress,
  onAccountAction,
  accountActionLabel = 'Receive',
}) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(t);
  }, [open]);

  const q = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (tab === 'accounts') return [];
    const list = q
      ? items.filter(
          (i) => i.name?.toLowerCase().includes(q) || i.meta?.toLowerCase().includes(q)
        )
      : items;
    return list.slice(0, q ? 25 : 10);
  }, [items, q, tab]);

  const filteredAccounts = useMemo(() => {
    if (tab === 'items') return [];
    const list = q
      ? accounts.filter(
          (a) => a.name?.toLowerCase().includes(q) || a.meta?.toLowerCase().includes(q)
        )
      : accounts;
    return list.slice(0, q ? 25 : 10);
  }, [accounts, q, tab]);

  const hasResults = filteredItems.length > 0 || filteredAccounts.length > 0;

  return (
    <BottomSheet
      open={open}
      manageHistory={manageHistory}
      onClose={onClose}
      title="Quick Lookup"
      subtitle="Check prices, stock levels & account balances"
      maxHeightClass="max-h-[90dvh]"
    >
      <div className="space-y-4">
        <div className="relative flex items-center h-12 px-4 rounded-3xl bg-b-surface1 border border-s-stroke2 text-body-2 text-t-primary focus-within:border-s-focus">
          <HugeIcon icon={Search01Icon} size={18} className="mr-2.5 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items, codes, or customers..."
            aria-label="Quick search"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-t-tertiary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 rounded-full text-t-secondary hover:text-t-primary cursor-pointer"
            >
              <HugeIcon icon={Cancel01Icon} size={15} tone="inherit" />
            </button>
          )}
        </div>

        <SegmentedControl
          value={tab}
          onChange={setTab}
          className="w-full"
          items={[
            { id: 'all', label: 'All' },
            { id: 'items', label: 'Products' },
            { id: 'accounts', label: 'Customers' },
          ]}
        />

        {loading ? (
          <div className="space-y-2.5 py-2">
            {[1, 2, 3].map((k) => (
              <div key={k} className="h-18 rounded-2xl bg-b-surface1 animate-pulse border border-s-subtle" />
            ))}
          </div>
        ) : !hasResults ? (
          <EmptyState
            icon={Search01Icon}
            title="No matches found"
            description="Try searching by product name, SKU, or customer phone."
          />
        ) : (
          <div className="space-y-5">
            {filteredItems.length > 0 && (
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-1 text-caption font-bold uppercase tracking-wider text-t-tertiary">
                  <HugeIcon icon={PackageIcon} size={14} tone="inherit" />
                  Products ({filteredItems.length})
                </span>
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-b-surface1 border border-s-subtle"
                  >
                    <button
                      type="button"
                      onClick={() => onItemPress?.(item)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <p className="text-sub-title-2 font-bold text-t-primary truncate">{item.name}</p>
                      {item.meta && (
                        <p className="text-caption text-t-secondary truncate mt-0.5">{item.meta}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        {item.priceLabel && (
                          <span className="font-mono text-caption font-bold text-t-primary tabular-nums">
                            {item.priceLabel}
                          </span>
                        )}
                        {item.badge && (
                          <span className={BADGE_CLASS[item.badgeTone] || BADGE_CLASS.green}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </button>
                    {onItemAction && (
                      <button
                        type="button"
                        onClick={() => onItemAction(item)}
                        className="inline-flex items-center gap-1 px-3 h-9 rounded-full bg-b-surface2 border border-s-stroke2 text-caption font-semibold text-t-primary hover:border-s-highlight shrink-0 cursor-pointer"
                      >
                        <HugeIcon icon={Add01Icon} size={14} tone="inherit" />
                        {itemActionLabel}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {filteredAccounts.length > 0 && (
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-1 text-caption font-bold uppercase tracking-wider text-t-tertiary">
                  <HugeIcon icon={UserGroupIcon} size={14} tone="inherit" />
                  Customers ({filteredAccounts.length})
                </span>
                {filteredAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-b-surface1 border border-s-subtle"
                  >
                    <button
                      type="button"
                      onClick={() => onAccountPress?.(acc)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <p className="text-sub-title-2 font-bold text-t-primary truncate">{acc.name}</p>
                      {acc.meta && (
                        <p className="text-caption text-t-secondary truncate mt-0.5">{acc.meta}</p>
                      )}
                      {acc.badge && (
                        <div className="mt-1.5">
                          <span className={BADGE_CLASS[acc.badgeTone] || BADGE_CLASS.yellow}>
                            {acc.badge}
                          </span>
                        </div>
                      )}
                    </button>
                    {onAccountAction && (
                      <button
                        type="button"
                        onClick={() => onAccountAction(acc)}
                        className="inline-flex items-center gap-1 px-3 h-9 rounded-full bg-[var(--accent-soft)] text-caption font-semibold text-[var(--accent-text)] shrink-0 cursor-pointer"
                      >
                        <HugeIcon icon={MoneyReceive01Icon} size={14} tone="inherit" />
                        {accountActionLabel}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </BottomSheet>
  );
}

export default MobileQuickSearchSheet;
