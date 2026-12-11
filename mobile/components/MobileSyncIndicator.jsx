'use client';

function CloudSyncSvg({ mode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 18h11a4 4 0 0 0 .88-7.9A5.5 5.5 0 0 0 7.7 7.6 4.5 4.5 0 0 0 6.5 18Z" />
      {mode === 'syncing' && (
        <g className="kap-cloud-spin">
          <path d="M9.6 13.5a2.4 2.4 0 0 1 4.1-1.7" />
          <path d="M14.1 10.6v1.4h-1.4" />
          <path d="M14.4 13.5a2.4 2.4 0 0 1-4.1 1.7" />
          <path d="M9.9 16.4V15h1.4" />
        </g>
      )}
      {mode === 'synced' && <path d="m9.6 13.4 1.6 1.6 3.3-3.5" />}
      {mode === 'pending' && <path d="M12 15.8V11m0 0-2 2m2-2 2 2" />}
      {mode === 'offline' && <path d="M3.5 3.5 20.5 20.5" />}
    </svg>
  );
}

/**
 * MobileSyncIndicator — Clickable phone header cloud sync pill (< 768px).
 * - Auto-imports trigger `isSyncing` on reload (.kap-cloud-spin).
 * - Unsynced device drafts show a pulsing orange `.ksync-dot` indicator; tapping runs manual export sync.
 * - Offline shows cloud with slash + pending badge.
 */
export function MobileSyncIndicator({
  isOnline = true,
  isSyncing = false,
  syncPercent = null,
  pendingCount = 0,
  needsSync = false,
  onClick,
  className = '',
}) {
  const showDot = !isSyncing && (needsSync || pendingCount > 0);
  const tag = onClick ? 'button' : 'div';
  const Comp = tag;
  const tapProps = onClick
    ? {
        type: 'button',
        onClick: () => {
          if (typeof navigator !== 'undefined') navigator.vibrate?.(6);
          onClick();
        },
      }
    : {};

  if (!isOnline) {
    return (
      <Comp
        {...tapProps}
        aria-label="Offline"
        title="Offline"
        className={`relative inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/25 text-[#B91C1C] dark:text-[#F87171] text-caption font-semibold ${
          onClick ? 'cursor-pointer' : ''
        } ${className}`.trim()}
      >
        <CloudSyncSvg mode="offline" />
        {pendingCount > 0 && (
          <span className="px-1.5 py-0.25 rounded-full bg-[#DC2626] text-white text-[10px] font-bold leading-tight tabular-nums">
            {pendingCount}
          </span>
        )}
        {showDot && <span className="ksync-dot" aria-hidden="true" />}
      </Comp>
    );
  }

  if (isSyncing) {
    const hasPct = typeof syncPercent === 'number' && Number.isFinite(syncPercent);
    return (
      <Comp
        {...tapProps}
        disabled={Boolean(onClick)}
        aria-label={hasPct ? `Syncing ${syncPercent}%` : 'Syncing'}
        className={`inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-[#F97316]/12 border border-[#F97316]/25 text-[#B45309] dark:text-[#FB923C] text-[11px] font-bold tabular-nums ${className}`.trim()}
      >
        <CloudSyncSvg mode="syncing" />
        <span>{hasPct ? `${syncPercent}%` : 'Syncing...'}</span>
      </Comp>
    );
  }

  if (showDot) {
    return (
      <Comp
        {...tapProps}
        aria-label="Sync pending drafts"
        title="Tap to sync pending drafts"
        className={`relative inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-[#F97316]/12 border border-[#F97316]/30 text-[#B45309] dark:text-[#FB923C] text-[11px] font-bold ${
          onClick ? 'cursor-pointer' : ''
        } ${className}`.trim()}
      >
        <CloudSyncSvg mode="pending" />
        {pendingCount > 0 && <span className="tabular-nums">{pendingCount}</span>}
        <span className="ksync-dot" aria-hidden="true" />
      </Comp>
    );
  }

  return (
    <Comp
      {...tapProps}
      aria-label="Synced"
      title="Synced"
      className={`relative inline-flex items-center justify-center h-9 px-2.5 rounded-full bg-[#289A48]/12 border border-[#289A48]/25 text-[#1E7B3A] dark:text-[#3DBE63] ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`.trim()}
    >
      <CloudSyncSvg mode="synced" />
    </Comp>
  );
}

export default MobileSyncIndicator;
