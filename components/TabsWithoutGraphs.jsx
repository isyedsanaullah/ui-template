'use client';

import { useState } from 'react';
import {
  DashboardSquare01Icon,
  CreditCardIcon,
  Settings01Icon,
  SecurityCheckIcon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';

export const SAMPLE_TABS = [
  { id: 'overview', label: 'Overview', icon: DashboardSquare01Icon },
  { id: 'billing', label: 'Billing', icon: CreditCardIcon },
  { id: 'members', label: 'Members', icon: UserGroupIcon, count: 24 },
  { id: 'features', label: 'Controls', icon: Settings01Icon },
  { id: 'security', label: 'Audit', icon: SecurityCheckIcon, count: 8 },
];

/**
 * ResponsiveTabs — Tabs Without Graphs
 * - Desktop (>= md): Displays Hugeicon + Label + Optional Count Badge
 * - Mobile (< md): Automatically collapses to Icon-Only pills with `aria-label` & `title`
 */
export function ResponsiveTabs({
  items = SAMPLE_TABS,
  value,
  onChange,
  fullWidthTray = true,
  className = '',
}) {
  const [internal, setInternal] = useState(items[0]?.id);
  const activeId = value !== undefined ? value : internal;

  const handleSelect = (id) => {
    setInternal(id);
    onChange?.(id);
  };

  return (
    <div
      role="tablist"
      aria-label="Section tabs"
      className={`${
        fullWidthTray
          ? 'w-full grid grid-flow-col auto-cols-fr gap-1.5 p-1.5 rounded-3xl bg-b-depth2 border border-s-subtle shadow-widget'
          : 'inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-b-depth2 border border-s-subtle'
      } ${className}`}
    >
      {items.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={tab.label}
            title={tab.label}
            onClick={() => handleSelect(tab.id)}
            className={`group flex items-center justify-center gap-2 h-11 px-4 max-md:px-0 rounded-2xl text-sub-title-2 font-semibold transition-all cursor-pointer ${
              isActive
                ? 'bg-b-surface2 text-t-primary shadow-widget border border-s-subtle'
                : 'border border-transparent text-t-secondary hover:text-t-primary hover:bg-b-surface1/60'
            }`}
          >
            {tab.icon && <HugeIcon icon={tab.icon} size={18} active={isActive} />}
            {/* Hidden on mobile (< 768px) so mobile shows only icons */}
            <span className="max-md:hidden truncate">{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`max-md:hidden px-2 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums ${
                  isActive ? 'bg-[var(--accent)] text-[var(--accent-fg)]' : 'bg-b-surface1 text-t-secondary'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * TabsWithoutGraphsShowcase — Full sample combining responsive tabs + tab panels
 */
export default function TabsWithoutGraphs() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-4">
      <ResponsiveTabs items={SAMPLE_TABS} value={activeTab} onChange={setActiveTab} />

      <div className="card p-6 max-md:p-4">
        <h3 className="text-h6 text-t-primary capitalize">{activeTab} Settings &amp; Details</h3>
        <p className="mt-1 text-body-2 text-t-secondary">
          This tab panel has no chart. Resize to mobile (&lt; 768px) and notice the tab bar above collapses cleanly to icon-only pills.
        </p>
      </div>
    </div>
  );
}

