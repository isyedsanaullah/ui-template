'use client';

/**
 * Inline or Section Circular Spinner
 */
export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    xs: 'size-4 border-2',
    sm: 'size-5 border-2',
    md: 'size-8 border-[3px]',
    lg: 'size-12 border-4',
  }[size] || 'size-8 border-[3px]';

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block rounded-full border-[var(--accent,var(--primary-01))] border-t-transparent animate-spin ${sizes} ${className}`}
    />
  );
}

/**
 * Animated Brand Wordmark Pulse Loader
 */
export function BrandPulseLoader({ label = 'ACADEMIX', text = 'Loading workspace telemetry...' }) {
  const letters = label.split('');
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center py-12 px-4">
      <div className="flex items-center gap-1.5">
        {letters.map((ch, idx) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 75}ms` }}
            className="text-2xl font-extrabold tracking-tight text-[var(--accent-text,var(--primary-01))] animate-pulse"
          >
            {ch}
          </span>
        ))}
      </div>
      {text && <p className="mt-3 text-caption font-medium text-t-secondary">{text}</p>}
    </div>
  );
}

/**
 * Shimmer Skeleton Card & Table Loaders
 */
export function SkeletonCard() {
  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="skeleton h-5 w-36" />
        <div className="skeleton h-8 w-20 rounded-full" />
      </div>
      <div className="skeleton h-9 w-28" />
      <div className="skeleton h-2 w-full rounded-full" />
    </div>
  );
}

export function SkeletonTable({ rows = 4 }) {
  return (
    <div className="card p-6 space-y-3">
      <div className="skeleton h-6 w-48 mb-4" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-2">
          <div className="skeleton size-10 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-3 w-1/4" />
          </div>
          <div className="skeleton h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/**
 * Full-Screen Blurred Loading Overlay
 */
export function FullPageLoader({ text = 'Preparing your portal...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-b-surface1/85 backdrop-blur-md p-6"
    >
      <Spinner size="lg" />
      <p className="mt-4 text-sub-title-2 font-semibold text-t-primary">{text}</p>
    </div>
  );
}

