'use client';

import { useState } from 'react';
import { Invoice01Icon, RefreshIcon, Wallet01Icon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../../icons/HugeIcon';
import { EmptyState } from '../../components/EmptyState';
import { SAMPLE_MOBILE_PAYMENTS, SAMPLE_MOBILE_SALES } from '../hooks/sampleMobileActivity';

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="kact-chev">
      <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Recent Activity for Phone Home (< 768px).
 * Pairs with MobileActionCards: same surface, hairlines, type scale and palette.
 * Paired CSS: Section 8 (part 2) in ui-template/theme/globals.css (.kact-*).
 */
export function MobileRecentActivity({
  isOnline = true,
  isAdmin = true,
  loading = false,
  primaryItems = SAMPLE_MOBILE_SALES,
  secondaryItems = SAMPLE_MOBILE_PAYMENTS,
  onPrimaryClick,
  onSecondaryClick,
  onViewAllPrimary,
  onViewAllSecondary,
  onRefresh,
}) {
  const [activityTab, setActivityTab] = useState('sales');

  const isSales = activityTab === 'sales';
  const showFooter =
    !loading &&
    (isSales
      ? primaryItems.length > 0 && Boolean(onViewAllPrimary)
      : isAdmin && secondaryItems.length > 0 && Boolean(onViewAllSecondary));

  return (
    <section aria-label="Recent activity" className="kact-root">
      <div className="kact-header">
        <h2 className="kact-heading">Recent Activity</h2>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            aria-label="Refresh recent activity"
            className="kact-refresh"
          >
            <HugeIcon icon={RefreshIcon} size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        )}
      </div>

      <div className="kact-tabs" role="tablist" aria-label="Activity type">
        <span aria-hidden="true" className="kact-thumb" data-pos={activityTab} />
        {['sales', 'payments'].map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activityTab === tab}
            onClick={() => setActivityTab(tab)}
            className="kact-tab"
          >
            {tab === 'sales' ? 'Sales' : 'Payments'}
          </button>
        ))}
      </div>

      <div className="kact-panel" role="tabpanel" key={activityTab}>
        {loading ? (
          <div className="kact-skel" aria-busy="true">
            {[1, 2, 3].map((k) => (
              <div key={k} className="kact-skel-row">
                <span className="kact-skel-chip" />
                <span className="kact-skel-lines">
                  <i />
                  <i />
                </span>
                <span className="kact-skel-amt" />
              </div>
            ))}
          </div>
        ) : isSales ? (
          primaryItems.length === 0 ? (
            <div className="kact-empty">
              <EmptyState
                icon={Invoice01Icon}
                title="No recent sales"
                description="Tap + Sale on the bottom bar to create your first invoice."
              />
            </div>
          ) : (
            primaryItems.map((s, i) => {
              const tone = s.tone || 'neutral';
              const state = tone === 'unpaid' ? 'unpaid' : tone === 'partial' ? 'partial' : 'paid';
              const pill =
                state === 'paid'
                  ? 'Paid'
                  : state === 'partial'
                    ? s.dueLabel || 'Partial'
                    : s.dueLabel || 'Unpaid';

              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onPrimaryClick?.(s)}
                  style={{ '--i': i }}
                  data-state={state}
                  className="kact-row"
                >
                  <span className="kact-chip" aria-hidden="true">
                    <HugeIcon icon={Invoice01Icon} size={18} />
                  </span>
                  <span className="kact-main">
                    <span className="kact-name">{s.customerName || 'Cash Customer'}</span>
                    <span className="kact-meta">
                      <span className="kact-inv">{s.code}</span>
                      <i aria-hidden="true" />
                      {s.dateLabel}
                    </span>
                  </span>
                  <span className="kact-amt">
                    <span className="kact-total">{s.amountLabel}</span>
                    <span className="kact-pill">{pill}</span>
                  </span>
                </button>
              );
            })
          )
        ) : secondaryItems.length === 0 ? (
          <div className="kact-empty">
            <EmptyState
              icon={Wallet01Icon}
              title={!isOnline ? 'Payments unavailable offline' : 'No recent payments'}
              description={
                !isOnline
                  ? 'Payments recorded while offline stay in Offline Drafts until you reconnect.'
                  : 'Tap Receive Payment above to record a customer payment.'
              }
            />
          </div>
        ) : (
          secondaryItems.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onSecondaryClick?.(g)}
              style={{ '--i': i }}
              data-state="paid"
              className="kact-row"
            >
              <span className="kact-chip" aria-hidden="true">
                <HugeIcon icon={Wallet01Icon} size={18} />
              </span>
              <span className="kact-main">
                <span className="kact-name">{g.title || 'Customer'}</span>
                <span className="kact-meta">{g.meta}</span>
              </span>
              <span className="kact-amt">
                <span className="kact-total kact-in">{g.amountLabel}</span>
              </span>
            </button>
          ))
        )}

        {showFooter && (
          <button
            type="button"
            className="kact-all"
            onClick={() => (isSales ? onViewAllPrimary?.() : onViewAllSecondary?.())}
          >
            View all {isSales ? 'sales' : 'payments'}
            <Chevron />
          </button>
        )}
      </div>
    </section>
  );
}

export default MobileRecentActivity;
