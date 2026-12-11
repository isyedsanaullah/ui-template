'use client';

/**
 * MobileAccordionCard — Single-open 3D expandable detail card for line items / sub-records.
 * Collapsed row shows only icon badge, title, optional subtitle/dimension, and rotating chevron.
 * Control `expanded` + `onToggle` from a single parent state so expanding one collapses others.
 */
export default function MobileAccordionCard({
  itemKey,
  expanded = false,
  onToggle,
  title,
  subtitle = '',
  accent = '#3649a8',
  icon = null,
  details = [],
}) {
  return (
    <div className={`ksd-item bg-b-surface2 ${expanded ? 'is-open' : ''}`}>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => {
          if (typeof navigator !== 'undefined') navigator.vibrate?.(5);
          onToggle?.(expanded ? null : itemKey);
        }}
        className="w-full min-h-[56px] flex items-center gap-3 text-left cursor-pointer"
      >
        <span
          className="kset-dev-icon size-10 shrink-0 rounded-[13px] grid place-items-center text-white"
          style={{ background: accent }}
        >
          {icon || (
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
              <path
                d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-extrabold text-t-primary truncate">{title}</span>
          {subtitle ? (
            <span className="block text-[12px] font-semibold text-t-secondary truncate">{subtitle}</span>
          ) : null}
        </span>

        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          aria-hidden="true"
          className={`ksd-chev shrink-0 text-t-secondary ${expanded ? 'is-open' : ''}`}
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {expanded && details.length > 0 ? (
        <div
          className="ksd-expand mt-3 pt-3 border-t border-s-subtle grid gap-2"
          style={{ gridTemplateColumns: `repeat(${Math.min(details.length, 3)}, minmax(0, 1fr))` }}
        >
          {details.map((d) => (
            <div key={d.label} className="kprof-device-tile bg-b-surface1 rounded-[12px] px-2.5 py-2">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-t-tertiary">
                {d.label}
              </span>
              <span className="block mt-0.5 text-[13px] font-extrabold text-t-primary tabular-nums truncate">
                {d.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
