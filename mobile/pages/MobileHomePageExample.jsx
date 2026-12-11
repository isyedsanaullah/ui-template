'use client';

import { useState } from 'react';
import MobileBottomBar from '../../layout/MobileBottomBar';
import MobileActionCards from '../components/MobileActionCards';
import MobileExportSheet from '../components/MobileExportSheet';
import { MobileQuickSearchSheet } from '../components/MobileQuickSearchSheet';
import MobileRecentActivity from '../components/MobileRecentActivity';
import { MobileSyncIndicator } from '../components/MobileSyncIndicator';
import PopHost from '../components/PopToast';
import { pop } from '../hooks/pop';

/**
 * MobileHomePageExample — Action-First Phone Home Blueprint (< 768px)
 * Header: compact brand title + clickable MobileSyncIndicator (live % + sync dot when drafts pending)
 * Body: 2-zone ActionCards carousel (.qa-*) + slim Admin Export bar + hairline-separated Recent Activity (.kact-panel)
 * Footer: None (content ends cleanly above fixed MobileBottomBar)
 */
export default function MobileHomePageExample({
  brandShort = 'CORE',
  isAdmin = true,
  isOnline = true,
  pendingDrafts = 1,
  onNavigate,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncPercent, setSyncPercent] = useState(null);
  const [draftCount, setDraftCount] = useState(pendingDrafts);

  const handleSyncTap = () => {
    if (!isOnline) {
      pop.error('Offline');
      return;
    }
    setSyncing(true);
    setSyncPercent(35);
    window.setTimeout(() => setSyncPercent(78), 350);
    window.setTimeout(() => {
      setSyncing(false);
      setSyncPercent(null);
      setDraftCount(0);
      pop.added(draftCount > 0 ? 'Drafts synced' : 'Up to date');
    }, 850);
  };

  return (
    <div className="min-h-dvh bg-b-surface1 text-t-primary pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))]">
      {/* Scrollable compact phone header */}
      <header className="px-3 h-16 flex items-center justify-between gap-3">
        <h1 className="text-h6 font-bold text-t-primary truncate">{brandShort}</h1>
        <MobileSyncIndicator
          isOnline={isOnline}
          isSyncing={syncing}
          syncPercent={syncPercent}
          needsSync={draftCount > 0}
          pendingCount={draftCount}
          onClick={handleSyncTap}
        />
      </header>

      <main className="px-3 pt-1 space-y-4">
        <MobileActionCards
          isAdmin={isAdmin}
          onReceivePayment={() => onNavigate?.('/receive-payment')}
          onAddStock={() => onNavigate?.('/stock/add')}
          onAddCustomer={() => onNavigate?.('/customers/new')}
          onAddProduct={() => onNavigate?.('/products/new')}
          onViewPayments={isAdmin ? () => onNavigate?.('/payment-history') : undefined}
          onViewStock={() => onNavigate?.('/stock')}
          onViewCustomers={() => onNavigate?.('/customers')}
          onViewProducts={() => onNavigate?.('/products')}
          onExport={() => setExportOpen(true)}
        />

        <MobileRecentActivity
          isOnline={isOnline}
          isAdmin={isAdmin}
          onPrimaryClick={(item) => onNavigate?.(`/sales/${item.id}`)}
          onSecondaryClick={(item) => onNavigate?.(`/payment-history/${item.id}`)}
          onViewAllPrimary={() => onNavigate?.('/sales')}
          onViewAllSecondary={() => onNavigate?.('/payment-history')}
          onRefresh={() => pop.info('Activity refreshed')}
        />
      </main>

      <MobileBottomBar
        activePath="/dashboard"
        pendingCount={draftCount}
        onNavigate={onNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleNotifs={() => onNavigate?.('/notifications')}
        onToggleProfile={() => onNavigate?.('/profile')}
      />

      <MobileQuickSearchSheet
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onItemPress={(item) => {
          setSearchOpen(false);
          onNavigate?.(`/products/${item.id}`);
        }}
        onAccountPress={(acc) => {
          setSearchOpen(false);
          onNavigate?.(`/customers/${acc.id}`);
        }}
      />

      <MobileExportSheet open={exportOpen} onClose={() => setExportOpen(false)} />
      <PopHost />
    </div>
  );
}
