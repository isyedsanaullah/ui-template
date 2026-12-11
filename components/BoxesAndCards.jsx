'use client';

import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowUp01Icon, ArrowDown01Icon, AlertCircleIcon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';

/**
 * Percentage Delta Pill Badge
 */
export function Percentage({ value = 0, className = '' }) {
  const num = Number(value) || 0;
  const isPositive = num >= 0;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold tabular-nums border ${
        isPositive
          ? 'bg-[#289A48]/10 text-[#1E7B3A] dark:text-[#3DBE63] border-[#289A48]/25'
          : 'bg-[#DC2626]/10 text-[#B91C1C] dark:text-[#F87171] border-[#DC2626]/25'
      } ${className}`}
    >
      <HugeIcon icon={isPositive ? ArrowUp01Icon : ArrowDown01Icon} size={12} tone="inherit" className="!text-current" />
      {Math.abs(num)}%
    </span>
  );
}

/**
 * Core 2.0 Surface Card Container
 */
export function Card({
  title,
  subtitle,
  icon,
  headContent,
  noPadding = false,
  className = '',
  children,
  ...rest
}) {
  const hasHeader = Boolean(title || subtitle || headContent || icon);

  return (
    <div className={`card ${noPadding ? '!p-0 overflow-hidden' : 'p-6 max-md:p-4'} ${className}`} {...rest}>
      {hasHeader && (
        <div className={`flex flex-wrap items-center justify-between gap-3 ${noPadding ? 'px-6 pt-5 pb-3' : 'mb-4'}`}>
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <div className="flex items-center justify-center size-10 rounded-2xl bg-b-surface1 border border-s-subtle shrink-0">
                <HugeIcon icon={icon} size={20} tone="primary" />
              </div>
            )}
            <div className="min-w-0">
              {title && <h3 className="text-h6 text-t-primary truncate">{title}</h3>}
              {subtitle && <p className="text-caption text-t-secondary truncate mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {headContent && <div className="flex items-center gap-2 shrink-0">{headContent}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * StatCardWithChart — Interactive KPI Tab Card with Recharts Sparkline & Tint
 */
export function StatCardWithChart({
  id,
  label,
  value,
  caption,
  delta,
  sparkline = [],
  isUpgrade = true,
  isSelected = false,
  onClick,
  className = '',
}) {
  return (
    <div
      id={id}
      role={onClick ? 'tab' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-selected={onClick ? isSelected : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative flex items-center justify-between gap-3 p-4.5 max-xl:p-3.5 rounded-3xl border transition-all duration-200 select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${
        isUpgrade
          ? 'bg-[#289A48]/[0.05] border-[#289A48]/20 hover:bg-[#289A48]/[0.09] dark:bg-[#3DBE63]/[0.08] dark:border-[#3DBE63]/30'
          : 'bg-[#DC2626]/[0.05] border-[#DC2626]/20 hover:bg-[#DC2626]/[0.09] dark:bg-[#F87171]/[0.08] dark:border-[#F87171]/30'
      } ${
        isSelected ? 'ring-2 ring-[var(--accent,var(--primary-01))] shadow-depth-toggle !bg-b-surface2' : ''
      } ${className}`}
    >
      <div className="min-w-0 flex-1">
        <span className="text-sub-title-2 text-t-secondary truncate block font-medium">{label}</span>
        <div className="mt-1 text-h3 max-xl:text-h4 font-mono font-bold tabular-nums text-t-primary leading-tight">
          {value}
        </div>
        {caption && <span className="mt-1 text-caption text-t-tertiary truncate block">{caption}</span>}
      </div>

      <div className="flex flex-col items-end justify-between gap-1.5 shrink-0 w-24 max-sm:w-20">
        {typeof delta === 'number' && <Percentage value={delta} />}
        {sparkline.length > 0 && (
          <div className="h-8 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparkline} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
                <Line
                  type="monotone"
                  dataKey="val"
                  stroke={isUpgrade ? 'var(--primary-02)' : 'var(--primary-03)'}
                  strokeWidth={2.5}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * StatCardWithoutChart — Capacity / Quota Box with Progress Bar
 */
export function StatCardWithoutChart({
  label,
  value,
  max,
  unit = '',
  caption,
  color = 'blue', // 'blue' | 'emerald' | 'purple' | 'amber'
  className = '',
}) {
  const numValue = Number(value) || 0;
  const numMax = Number(max) || 0;
  const percent = numMax > 0 ? Math.min(100, Math.round((numValue / numMax) * 100)) : null;

  const palette = {
    blue: {
      bar: 'bg-primary-01',
      badge: 'bg-primary-01/10 text-primary-01 border-primary-01/20',
    },
    emerald: {
      bar: 'bg-[#289A48]',
      badge: 'bg-[#289A48]/10 text-[#1E7B3A] dark:text-[#3DBE63] border-[#289A48]/25',
    },
    purple: {
      bar: 'bg-[#4F46E5]',
      badge: 'bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#818CF8] border-[#4F46E5]/25',
    },
    amber: {
      bar: 'bg-[#D97706]',
      badge: 'bg-[#D97706]/10 text-[#B45309] dark:text-[#FBBF24] border-[#D97706]/25',
    },
  }[color] || {
    bar: 'bg-primary-01',
    badge: 'bg-primary-01/10 text-primary-01 border-primary-01/20',
  };

  return (
    <div
      className={`group flex flex-col justify-between p-5 max-md:p-4 rounded-3xl bg-b-surface2 border border-s-subtle shadow-widget hover:border-s-highlight transition-all ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-caption font-semibold text-t-secondary uppercase tracking-wider truncate">
          {label}
        </span>
        {percent !== null && (
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold border tabular-nums ${palette.badge}`}>
            {percent}%
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2 flex-wrap">
        <span className="text-h3 max-md:text-h4 font-mono font-bold tabular-nums text-t-primary leading-tight">
          {typeof value === 'number' ? value.toLocaleString() : value}
          {unit && <span className="text-body-2 font-normal text-t-tertiary ml-1">{unit}</span>}
        </span>
        {numMax > 0 && <span className="text-caption font-mono text-t-tertiary">/ {numMax.toLocaleString()}</span>}
      </div>

      <div className="mt-3.5 space-y-1.5">
        {percent !== null && (
          <div className="w-full h-1.5 rounded-full bg-b-depth2 border border-s-subtle overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-500 ${palette.bar}`} style={{ width: `${percent}%` }} />
          </div>
        )}
        <p className="text-[11px] text-t-tertiary">
          {caption || (numMax > 0 ? `out of ${numMax.toLocaleString()} allowed` : 'Current usage')}
        </p>
      </div>
    </div>
  );
}

/**
 * StatStrip — Horizontal 4-Column Divided KPI Strip
 */
export function StatStrip({ items = [], className = '' }) {
  return (
    <div
      className={`card p-6 max-md:p-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-s-subtle ${className}`}
    >
      {items.map((item, idx) => (
        <div key={item.label || idx} className={`${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''} flex items-start justify-between gap-4`}>
          <div className="min-w-0 flex-1">
            <span className="text-sub-title-2 text-t-secondary truncate block mb-2">{item.label}</span>
            <div className="text-h3 max-md:text-h4 text-t-primary tabular-nums">{item.value}</div>
            {(item.delta !== undefined || item.subtitle) && (
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                {item.delta !== undefined && <Percentage value={item.delta} />}
                {item.subtitle && <span className="text-caption text-t-tertiary">{item.subtitle}</span>}
              </div>
            )}
          </div>
          {item.icon && (
            <div className="flex items-center justify-center size-12 shrink-0 rounded-full bg-b-surface1 border border-s-subtle">
              <HugeIcon icon={item.icon} size={22} tone="brand" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * AlertBox — Highlighted Notice / Callout Box
 */
export function AlertBox({ title, description, variant = 'info', action, className = '' }) {
  const styles = {
    info: 'bg-primary-01/8 border-primary-01/25 text-primary-01',
    success: 'bg-[#289A48]/10 border-[#289A48]/25 text-[#1E7B3A] dark:text-[#3DBE63]',
    warning: 'bg-[#F97316]/10 border-[#F97316]/25 text-[#B45309] dark:text-[#FB923C]',
    danger: 'bg-[#DC2626]/10 border-[#DC2626]/25 text-[#B91C1C] dark:text-[#F87171]',
  }[variant];

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 rounded-3xl border ${styles} ${className}`}>
      <div className="flex items-start gap-3">
        <HugeIcon icon={AlertCircleIcon} size={20} tone="inherit" className="mt-0.5 !text-current" />
        <div>
          <p className="text-sub-title-2 font-bold text-t-primary">{title}</p>
          {description && <p className="text-caption text-t-secondary mt-0.5">{description}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

