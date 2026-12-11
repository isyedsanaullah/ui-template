'use client';

import { useState, useCallback, useEffect } from 'react';
import Sidebar, { DEFAULT_NAV_ITEMS } from './Sidebar';
import Header, { NotificationsDrawer, ProfileMenu } from './Header';
import ContentArea from './ContentArea';
import MobileBottomBar from './MobileBottomBar';
import { DashboardFooter } from './Footers';
import HeaderProvider from './HeaderContext';
import { useTheme } from '../theme/ThemeProvider';

const DEFAULT_NOTIFICATIONS = [
  { id: '1', title: 'Monthly Revenue Milestone Reached', body: 'Collections crossed target by +14.2% this week.', date: '2h ago' },
  { id: '2', title: 'New Workspace Provisioned', body: 'Northstar Science Institute completed onboarding.', date: 'Yesterday' },
];

/**
 * MainTemplate — Complete Core 2.0 Application Shell
 * - [data-app] scoped Light/Dark & Plan Accent variables + #app-portal-root
 * - HeaderProvider for dynamic per-page Header actions (Dashboard keeps search bar)
 * - Unfixed Header & Sidebar on mobile (< 1024px); ONLY MobileBottomBar stays fixed on scroll
 * - Theme switcher lives inside ProfileMenu
 */
export default function MainTemplate({
  children,
  pageTitle = 'Dashboard',
  activePath = '/dashboard',
  onNavigate,
  onSignOut,
  navItems = DEFAULT_NAV_ITEMS,
  user = { name: 'Alex Morgan', email: 'alex@academix.ui', role: 'Workspace Admin', avatarUrl: '' },
  brandName = 'Academix',
  brandAccent = 'UI',
  notifications = DEFAULT_NOTIFICATIONS,
  showFooter = true,
  showMobileBar = true,
  primaryShortcut,
}) {
  const { theme, plan, themeMounted } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState('top');

  const isDashboard = activePath === '/dashboard' || activePath === '/';
  const initials = user?.name?.charAt(0)?.toUpperCase() || 'U';

  const handleToggleSidebar = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1280px)').matches) {
      setSidebarCompact((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sidebarOpen]);

  return (
    <HeaderProvider>
      <div
        data-app="workspace"
        data-theme={themeMounted ? theme : 'light'}
        data-plan={plan || 'starter'}
        className={`relative min-h-screen bg-b-surface1 text-t-primary font-inter transition-[padding,background-color,color] duration-250 ease-out ${
          sidebarCompact ? 'xl:pl-22' : 'xl:pl-85 max-4xl:xl:pl-70 max-3xl:xl:pl-60'
        }`}
      >
        <Sidebar
          navItems={navItems}
          activePath={activePath}
          onNavigate={onNavigate}
          mobileOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          compact={sidebarCompact}
          brandName={brandName}
          brandAccent={brandAccent}
        />

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-b-surface1/75 backdrop-blur-xs xl:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        <Header
          pageTitle={pageTitle}
          isDashboard={isDashboard}
          planLabel={plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : 'Standard'}
          user={user}
          sidebarCompact={sidebarCompact}
          sidebarOpen={sidebarOpen}
          unreadCount={notifications.length}
          onToggleSidebar={handleToggleSidebar}
          onToggleNotifs={() => {
            setProfileOpen(false);
            setNotifOpen((p) => !p);
          }}
          onToggleProfile={() => {
            setNotifOpen(false);
            setProfileAnchor('top');
            setProfileOpen((p) => !p);
          }}
          onNavigate={onNavigate}
        />

        <div className={`lg:pt-22 pt-0 ${showMobileBar ? 'max-lg:pb-24 pb-8' : 'pb-8'}`}>
          <main className="center-with-sidebar pt-2 max-md:pt-1">
            <ContentArea>
              {children}
              {showFooter && <DashboardFooter appName={`${brandName}.${brandAccent}`} />}
            </ContentArea>
          </main>
        </div>

        {showMobileBar && (
          <MobileBottomBar
            activePath={activePath}
            unreadCount={notifications.length}
            avatarUrl={user?.avatarUrl}
            initials={initials}
            primaryShortcut={primaryShortcut}
            onNavigate={onNavigate}
            onOpenMore={() => {
              setNotifOpen(false);
              setProfileOpen(false);
              setSidebarOpen(true);
            }}
            onToggleNotifs={() => {
              setProfileOpen(false);
              setNotifOpen((p) => !p);
            }}
            onToggleProfile={() => {
              setNotifOpen(false);
              setProfileAnchor('bottom');
              setProfileOpen((p) => !p);
            }}
          />
        )}

        <NotificationsDrawer
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          notifications={notifications}
        />

        <ProfileMenu
          open={profileOpen}
          onClose={() => setProfileOpen(false)}
          user={user}
          anchor={profileAnchor}
          onNavigate={onNavigate}
          onSignOut={onSignOut}
        />

        {/* Portal Root INSIDE [data-app] so Modals, Drawers & Select Popovers inherit theme & accent */}
        <div id="app-portal-root" className="relative z-[100]" />
      </div>
    </HeaderProvider>
  );
}
