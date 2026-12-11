'use client';

import { useState, useEffect } from 'react';
import {
  Building03Icon,
  Copy01Icon,
  Tick02Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Download04Icon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';
import { Button } from './Buttons';
import { Checkbox } from './Forms';

/**
 * TableHeader — Card Top Bar for Tables (Title, Count Pill, Bulk Actions, Export)
 */
export function TableHeader({
  title = 'Directory',
  totalCount = 0,
  selectedCount = 0,
  onExport,
  actions,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-s-subtle bg-b-surface2">
      <div className="flex items-center gap-2.5">
        <h3 className="text-h6 text-t-primary">{title}</h3>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-b-surface1 border border-s-subtle text-t-secondary tabular-nums">
          {totalCount}
        </span>
        {selectedCount > 0 && (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent-text)]">
            {selectedCount} selected
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {onExport && (
          <Button size="sm" variant="white" icon={Download04Icon} onClick={onExport}>
            Export
          </Button>
        )}
        {actions}
      </div>
    </div>
  );
}

/**
 * DataTable — Core 2.0 Responsive Table with Selection, Initials Badges, Copy-on-Hover & Empty State
 */
export function DataTable({
  rows = [],
  selectedIds = [],
  onToggleSelect,
  onToggleAll,
  onRowClick,
  onResetFilters,
  hasActiveFilters = false,
}) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (e, text, id) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const allSelected = rows.length > 0 && rows.every((r) => selectedIds.includes(r.id));

  if (rows.length === 0) {
    return (
      <div className="py-16 px-4 text-center">
        <div className="mx-auto mb-3 flex items-center justify-center size-12 rounded-2xl bg-b-surface1 text-t-tertiary border border-s-subtle">
          <HugeIcon icon={Building03Icon} size={24} tone="muted" />
        </div>
        <p className="text-sub-title-1 font-bold text-t-primary">No records match your filter</p>
        <p className="mt-1 text-body-2 text-t-secondary max-w-sm mx-auto">
          Try clearing your search term or resetting the active filters.
        </p>
        {hasActiveFilters && onResetFilters && (
          <Button variant="secondary" size="sm" className="mt-4" onClick={onResetFilters}>
            Clear all filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse table-auto">
        <thead>
          <tr className="border-b border-s-subtle text-caption font-semibold text-t-tertiary uppercase tracking-wider bg-b-depth2/50">
            {onToggleAll && (
              <th className="py-3.5 pl-6 pr-2 w-10">
                <Checkbox checked={allSelected} onChange={onToggleAll} ariaLabel="Select all rows" />
              </th>
            )}
            <th className="py-3.5 pl-4 pr-4 min-w-[220px]">Organization</th>
            <th className="py-3.5 px-4">Location</th>
            <th className="py-3.5 px-3 whitespace-nowrap">Code</th>
            <th className="py-3.5 px-3 whitespace-nowrap">Phone</th>
            <th className="py-3.5 px-3 whitespace-nowrap">Status</th>
            <th className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">Renewal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-s-subtle text-body-2">
          {rows.map((row) => {
            const isSelected = selectedIds.includes(row.id);
            const isActive = row.status === 'active';
            return (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="group cursor-pointer hover:bg-b-highlight transition-colors"
              >
                {onToggleSelect && (
                  <td className="py-4 pl-6 pr-2" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={isSelected}
                      onChange={() => onToggleSelect(row.id)}
                      ariaLabel={`Select ${row.name}`}
                    />
                  </td>
                )}
                <td className="py-4 pl-4 pr-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`size-11 rounded-2xl flex items-center justify-center font-bold text-xs uppercase shrink-0 border ${
                        isActive
                          ? 'bg-[#289A48]/12 text-[#1E7B3A] dark:text-[#3DBE63] border-[#289A48]/30'
                          : 'bg-[#DC2626]/12 text-[#B91C1C] dark:text-[#F87171] border-[#DC2626]/30'
                      }`}
                    >
                      {row.code?.slice(0, 2) || 'WS'}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-t-primary text-sub-title-2 truncate group-hover:text-[var(--accent-text)] transition-colors">
                        {row.name}
                      </p>
                      <p className="text-caption text-t-tertiary truncate">{row.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-caption text-t-secondary">{row.city}</td>
                <td className="py-4 px-3 whitespace-nowrap">
                  <span className="font-mono text-[11px] font-semibold text-t-secondary bg-b-surface1 border border-s-subtle px-2.5 py-1 rounded-lg">
                    {row.code}
                  </span>
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                  <div className="group/phone inline-flex items-center gap-1.5 text-caption font-mono text-t-secondary">
                    <span>{row.phone}</span>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, row.phone, row.id)}
                      aria-label="Copy phone"
                      className="opacity-0 group-hover/phone:opacity-100 p-1 rounded-md hover:bg-b-surface1 transition-all cursor-pointer"
                    >
                      <HugeIcon
                        icon={copiedId === row.id ? Tick02Icon : Copy01Icon}
                        size={14}
                        tone={copiedId === row.id ? 'success' : 'default'}
                      />
                    </button>
                  </div>
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                  <span className={`label ${isActive ? 'label-green' : row.status === 'expired' ? 'label-yellow' : 'label-red'}`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap font-mono text-caption text-t-primary">
                  {row.renewalDate}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Pagination — Pill Container with Page Indicators, Ellipsis, and Go-To Jump Form
 */
export function Pagination({ currentPage = 1, totalPages = 1, onPageChange }) {
  const [jumpInput, setJumpInput] = useState(String(currentPage));

  useEffect(() => {
    setJumpInput(String(currentPage));
  }, [currentPage]);

  if (!totalPages || totalPages <= 1) return null;

  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [1];
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  const handleJump = (e) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!isNaN(num) && num >= 1 && num <= totalPages) {
      onPageChange?.(num);
    } else {
      setJumpInput(String(currentPage));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-b-surface2 border border-s-subtle px-5 py-3.5 rounded-3xl shadow-widget">
      <div className="text-caption text-t-secondary font-medium">
        Page <span className="text-[var(--accent-text)] font-bold tabular-nums">{currentPage}</span> of{' '}
        <span className="text-t-primary font-bold tabular-nums">{totalPages}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => currentPage > 1 && onPageChange?.(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="flex items-center justify-center size-9 rounded-full border border-s-stroke2 bg-b-surface1 text-t-secondary hover:text-t-primary disabled:opacity-40 cursor-pointer"
        >
          <HugeIcon icon={ArrowLeft01Icon} size={16} tone="inherit" />
        </button>

        <div className="hidden md:flex items-center gap-1">
          {getPages().map((p, idx) =>
            p === '...' ? (
              <span key={`e-${idx}`} className="px-2 text-t-tertiary font-mono text-caption">
                ...
              </span>
            ) : (
              <button
                key={p}
                type="button"
                onClick={() => onPageChange?.(p)}
                className={`size-9 rounded-full text-caption font-bold tabular-nums border transition-all cursor-pointer ${
                  currentPage === p
                    ? 'bg-primary-01 text-white dark:text-[#101010] border-primary-01 shadow-widget'
                    : 'bg-b-surface1 border-s-subtle text-t-secondary hover:text-t-primary'
                }`}
              >
                {p}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => currentPage < totalPages && onPageChange?.(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="flex items-center justify-center size-9 rounded-full border border-s-stroke2 bg-b-surface1 text-t-secondary hover:text-t-primary disabled:opacity-40 cursor-pointer"
        >
          <HugeIcon icon={ArrowRight01Icon} size={16} tone="inherit" />
        </button>

        <form onSubmit={handleJump} className="flex items-center gap-1.5 ml-2 border-l border-s-subtle pl-3">
          <span className="text-[11px] uppercase font-bold tracking-wider text-t-tertiary">Go to</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            aria-label="Jump to page"
            className="w-13 h-9 text-center text-caption font-bold tabular-nums bg-b-surface1 border border-s-stroke2 rounded-full text-t-primary outline-none focus:border-s-focus"
          />
          <button
            type="submit"
            className="px-3 h-9 text-[11px] font-bold uppercase tracking-wider bg-b-surface1 border border-s-stroke2 text-[var(--accent-text)] hover:bg-b-highlight rounded-full cursor-pointer"
          >
            Jump
          </button>
        </form>
      </div>
    </div>
  );
}

