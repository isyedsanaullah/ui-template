'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Search01Icon,
  Cancel01Icon,
  FilterHorizontalIcon,
  ArrowDown01Icon,
  HourglassIcon,
  Add01Icon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';
import { getAppPortalRoot } from '../theme/ThemeProvider';
import { Button } from './Buttons';

/**
 * Pill Search Input Bar with Clear Button
 */
export function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search by name, code, email...',
  className = '',
}) {
  return (
    <div
      className={`relative flex items-center flex-1 min-w-[240px] max-w-md h-12 px-4.5 rounded-3xl bg-b-surface2 border border-s-subtle text-body-2 text-t-primary focus-within:border-s-focus shadow-widget transition-all ${className}`}
    >
      <HugeIcon icon={Search01Icon} size={18} className="mr-2.5 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent outline-none placeholder:text-t-tertiary"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange?.('')}
          aria-label="Clear search"
          className="p-1 rounded-full text-t-secondary hover:text-t-primary cursor-pointer"
        >
          <HugeIcon icon={Cancel01Icon} size={15} tone="inherit" />
        </button>
      )}
    </div>
  );
}

/**
 * Portaled Filter Dropdown Pill
 */
export function FilterDropdown({
  label = 'All Plans',
  value = '',
  onChange,
  options = [
    { id: '', name: 'All Plans' },
    { id: 'starter', name: 'Starter' },
    { id: 'standard', name: 'Standard' },
    { id: 'premium', name: 'Premium' },
  ],
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 170 });
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      if (!btnRef.current) return;
      const r = btnRef.current.getBoundingClientRect();
      setCoords({ top: r.bottom + 6, left: r.left, width: Math.max(r.width, 170) });
    };
    update();
    const onOutside = (e) => {
      if (btnRef.current && !btnRef.current.contains(e.target) && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('resize', update);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('resize', update);
    };
  }, [open]);

  const activeOpt = options.find((o) => o.id === value);
  const portalRoot = typeof document !== 'undefined' ? getAppPortalRoot() : null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-2 h-12 px-4 rounded-3xl border text-caption font-semibold transition-all cursor-pointer shadow-widget ${
          value
            ? 'bg-[var(--accent-soft)] border-[var(--accent)]/40 text-[var(--accent-text)]'
            : 'bg-b-surface2 border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight'
        }`}
      >
        <HugeIcon icon={FilterHorizontalIcon} size={16} active={Boolean(value)} />
        <span>{activeOpt?.name || label}</span>
        <HugeIcon icon={ArrowDown01Icon} size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && portalRoot &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            style={{ position: 'fixed', top: `${coords.top}px`, left: `${coords.left}px`, minWidth: `${coords.width}px` }}
            className="z-[115] p-2 rounded-[1.25rem] bg-b-surface2 border border-s-subtle shadow-dropdown animate-slide-up"
          >
            {options.map((opt) => {
              const selected = opt.id === value;
              return (
                <button
                  key={opt.id || 'all'}
                  type="button"
                  onClick={() => {
                    onChange?.(opt.id);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-left text-body-2 transition-colors cursor-pointer ${
                    selected ? 'bg-b-highlight text-t-primary font-semibold' : 'text-t-secondary hover:bg-b-highlight/60 hover:text-t-primary'
                  }`}
                >
                  <span>{opt.name}</span>
                  {selected && <span className="size-2 rounded-full" style={{ background: 'var(--accent, var(--primary-01))' }} />}
                </button>
              );
            })}
          </div>,
          portalRoot
        )}
    </>
  );
}

/**
 * FilterToolbar — Complete Search + Dropdown + Icon Toggle + Reset + Primary Action Row
 */
export default function FilterToolbar({
  search,
  onSearchChange,
  planFilter,
  onPlanFilterChange,
  expiringOnly = false,
  onToggleExpiring,
  onReset,
  primaryActionLabel,
  onPrimaryAction,
}) {
  const hasFilters = Boolean(search || planFilter || expiringOnly);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <SearchBar value={search} onChange={onSearchChange} />

      <div className="flex flex-wrap items-center gap-2.5">
        <FilterDropdown value={planFilter} onChange={onPlanFilterChange} />

        {onToggleExpiring && (
          <button
            type="button"
            onClick={onToggleExpiring}
            title="Filter expiring soon (<= 30 days)"
            aria-label="Filter expiring soon"
            aria-pressed={expiringOnly}
            className={`flex items-center justify-center size-12 rounded-full border transition-all cursor-pointer ${
              expiringOnly
                ? 'bg-[#D97706]/15 border-[#D97706] text-[#B45309] dark:text-[#FBBF24] shadow-depth'
                : 'bg-b-surface2 border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget'
            }`}
          >
            <HugeIcon icon={HourglassIcon} size={18} tone="inherit" className="!text-current" />
          </button>
        )}

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="h-12 px-4 rounded-3xl bg-b-surface1 border border-s-subtle text-caption font-semibold text-t-secondary hover:text-t-primary cursor-pointer"
          >
            Reset
          </button>
        )}

        {primaryActionLabel && (
          <Button variant="primary" icon={Add01Icon} onClick={onPrimaryAction}>
            {primaryActionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

