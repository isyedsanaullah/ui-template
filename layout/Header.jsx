'use client';

import { useState, useEffect, useRef, memo } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Logout03Icon,
  Megaphone01Icon,
  Menu01Icon,
  Moon02Icon,
  Notification03Icon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  RefreshIcon,
  Search01Icon,
  Settings01Icon,
  Sun03Icon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';
import { Button } from '../components/Buttons';
import { useTheme, getAppPortalRoot } from '../theme/ThemeProvider';
import { useHeaderConfig } from './HeaderContext';
import ExportDropdown from './ExportDropdown';

const QUICK_ROUTES = [
  { to: '/dashboard', label: 'Dashboard Overview' },
  { to: '/organizations', label: 'All Workspaces' },
  { to: '/finance/overview', label: 'Accounting Overview' },
  { to: '/analytics', label: 'Telemetry Reports' },
  { to: '/settings', label: 'Workspace Settings' },
];

/**
 * Attached Header Search Dropdown with Ctrl+K shortcut (used on Dashboard).
 */
const HeaderSearch = memo(function HeaderSearch({ routes = QUICK_ROUTES, onNavigate, autoFocus, onCloseMobile }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const filtered = query.trim()
    ? routes.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()))
    : routes;

  useEffect(() => {
    if (autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 60);
      setOpen(true);
    }
  }, [autoFocus]);

  useEffect(() => {
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        onCloseMobile?.();
      }
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === 'Escape') {
        setOpen(false);
        onCloseMobile?.();
      }
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [onCloseMobile]);

  const handleSelect = (to) => {
    onNavigate?.(to);
    setOpen(false);
    setQuery('');
    onCloseMobile?.();
  };

  return (
    <div ref={containerRef} className="relative w-full md:w-auto">
      <div className="relative flex items-center w-full md:w-72 lg:w-80 h-12 px-4 rounded-3xl bg-b-surface2 border border-s-subtle text-body-2 text-t-primary focus-within:border-s-focus focus-within:bg-b-surface1 shadow-widget transition-all">
        <HugeIcon icon={Search01Icon} size={18} tone="default" className="mr-2.5 pointer-events-none" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search anything..."
          aria-label="Search pages and features"
          className="min-w-0 flex-1 bg-transparent text-body-2 text-t-primary outline-none placeholder:text-t-secondary"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="p-1 rounded-full text-t-tertiary hover:text-t-primary cursor-pointer"
          >
            <HugeIcon icon={Cancel01Icon} size={16} />
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex shrink-0 items-center rounded-lg bg-b-surface1 px-2 py-0.5 font-mono text-[11px] font-medium text-t-tertiary border border-s-subtle">
            Ctrl K
          </kbd>
        )}
      </div>

      {open && (
        <div className="absolute top-[calc(100%+0.5rem)] right-0 z-50 w-full sm:w-88 p-3 rounded-3xl bg-b-surface2 border border-s-subtle shadow-dropdown animate-slide-up max-h-[60vh] overflow-y-auto custom-drawer-scrollbar">
          <div className="px-3 py-1.5 text-caption font-semibold text-t-tertiary uppercase tracking-wider">
            {query.trim() ? 'Matching Pages' : 'Quick Navigation'}
          </div>
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-body-2 text-t-tertiary">No matching pages found</p>
          ) : (
            <div className="space-y-1 mt-1">
              {filtered.map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleSelect(item.to)}
                  className="group flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-b-highlight cursor-pointer"
                >
                  <div className="flex items-center justify-center size-8 rounded-xl bg-b-surface1 border border-s-subtle shrink-0">
                    <HugeIcon icon={ArrowRight01Icon} size={14} className="group-hover:text-[var(--accent,var(--primary-01))]" />
                  </div>
                  <span className="truncate text-sub-title-2 text-t-secondary group-hover:text-t-primary">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export function NotificationsDrawer({ open = false, onClose, notifications = [] }) {
  const portalRoot = typeof document !== 'undefined' ? getAppPortalRoot() : null;

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !portalRoot) return null;

  return createPortal(
    <div className="fixed inset-0 z-[105] flex justify-end" role="dialog" aria-modal="true" aria-label="Notifications">
      <div className="fixed inset-0 bg-b-surface1/75 backdrop-blur-xs animate-fade-in" onClick={onClose} />
      <div className="relative z-10 flex flex-col w-108 max-md:w-[calc(100vw-1.5rem)] m-3 rounded-4xl bg-b-surface2 border border-s-subtle shadow-dropdown overflow-hidden animate-slide-left">
        <div className="flex items-center justify-between h-20 px-7 border-b border-s-subtle">
          <div className="flex items-center gap-2.5">
            <HugeIcon icon={Notification03Icon} size={20} active />
            <h3 className="text-h5 text-t-primary">Notifications</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="flex items-center justify-center size-10 rounded-full bg-b-surface1 text-t-secondary hover:text-t-primary cursor-pointer"
          >
            <HugeIcon icon={Cancel01Icon} size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-drawer-scrollbar">
          {notifications.map((n) => (
            <div key={n.id} className="flex items-start gap-3.5 p-4 rounded-3xl hover:bg-b-highlight border border-transparent hover:border-s-subtle transition-all">
              <div className="flex shrink-0 items-center justify-center size-11 rounded-full bg-b-surface1 border border-s-subtle">
                <HugeIcon icon={Megaphone01Icon} size={20} active />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sub-title-2 text-t-primary">{n.title}</p>
                <p className="mt-1 text-body-2 text-t-secondary">{n.body}</p>
                <p className="mt-1.5 text-caption text-t-tertiary">{n.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    portalRoot
  );
}

export function ProfileMenu({ open = false, onClose, user, anchor = 'top', onNavigate, onSignOut }) {
  const { theme, setTheme } = useTheme();
  const portalRoot = typeof document !== 'undefined' ? getAppPortalRoot() : null;
  if (!open || !portalRoot) return null;

  const initials = user?.name?.charAt(0)?.toUpperCase() || 'U';
  const positionClass =
    anchor === 'bottom'
      ? 'fixed bottom-22 right-3 z-[106]'
      : 'fixed top-20 right-6 max-md:right-3 z-[106]';

  return createPortal(
    <div className="fixed inset-0 z-[105]" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        role="menu"
        className={`${positionClass} w-72 max-w-[calc(100vw-1.5rem)] p-3 rounded-4xl bg-b-surface2 border border-s-subtle shadow-dropdown animate-slide-up`}
      >
        <div className="flex items-center gap-3 p-3 mb-2 rounded-3xl bg-b-surface1 border border-s-subtle">
          <div className="size-11 rounded-full overflow-hidden shrink-0 border border-s-stroke2 bg-[var(--accent-soft)] flex items-center justify-center">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name || 'Profile'} className="size-full object-cover" />
            ) : (
              <span className="text-sub-title-2 font-bold text-[var(--accent-text)]">{initials}</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sub-title-1 text-t-primary">{user?.name || 'User'}</p>
            <p className="truncate text-caption text-t-secondary">{user?.email || ''}</p>
            <span className="mt-1 inline-flex label label-blue !h-5 !text-[10px]">{user?.role || 'Member'}</span>
          </div>
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              onNavigate?.('/profile');
              onClose?.();
            }}
            className="group flex w-full items-center gap-3 h-11 px-3.5 rounded-2xl text-button text-t-secondary hover:bg-b-highlight hover:text-t-primary cursor-pointer"
          >
            <HugeIcon icon={UserIcon} size={18} />
            <span>My Profile</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate?.('/settings');
              onClose?.();
            }}
            className="group flex w-full items-center gap-3 h-11 px-3.5 rounded-2xl text-button text-t-secondary hover:bg-b-highlight hover:text-t-primary cursor-pointer"
          >
            <HugeIcon icon={Settings01Icon} size={18} />
            <span>Settings</span>
          </button>

          {/* Theme Switcher lives strictly inside the Profile Panel */}
          <div className="flex items-center justify-between h-11 px-3.5 rounded-2xl text-button text-t-secondary">
            <div className="flex items-center gap-3">
              <HugeIcon icon={theme === 'dark' ? Moon02Icon : Sun03Icon} size={18} />
              <span>Appearance</span>
            </div>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-b-surface1 border border-s-subtle">
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-label="Light mode"
                className={`flex items-center justify-center size-7 rounded-full cursor-pointer ${
                  theme === 'light' ? 'bg-b-pop text-t-primary shadow-widget' : 'text-t-secondary'
                }`}
              >
                <HugeIcon icon={Sun03Icon} size={14} tone="inherit" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-label="Dark mode"
                className={`flex items-center justify-center size-7 rounded-full cursor-pointer ${
                  theme === 'dark' ? 'bg-b-pop text-t-primary shadow-widget' : 'text-t-secondary'
                }`}
              >
                <HugeIcon icon={Moon02Icon} size={14} tone="inherit" />
              </button>
            </div>
          </div>
        </div>

        <div className="my-2 h-px bg-s-subtle" />
        <button
          type="button"
          onClick={() => {
            onClose?.();
            onSignOut?.();
          }}
          className="group flex w-full items-center gap-3 h-11 px-3.5 rounded-2xl text-button text-t-secondary hover:bg-[#DC2626]/10 hover:text-[#DC2626] cursor-pointer"
        >
          <HugeIcon icon={Logout03Icon} size={18} tone="inherit" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>,
    portalRoot
  );
}

/**
 * Core 2.0 Top Header
 * - Fixed on desktop (lg+), scrolls normally on mobile (< 1024px)
 * - Intuitive PanelLeftClose/Open toggle
 * - Dashboard keeps overview/search header; all other routes render dynamic per-page action bar
 * - Top-right Owner/User Profile Avatar opens ProfileMenu containing the theme switcher
 */
export default function Header({
  pageTitle = 'Dashboard',
  isDashboard = false,
  planLabel = 'Standard',
  user = { name: 'Alex Morgan', email: 'alex@academix.ui', role: 'Workspace Admin', avatarUrl: '' },
  sidebarCompact = false,
  sidebarOpen = false,
  onToggleSidebar,
  onToggleNotifs,
  onToggleProfile,
  onNavigate,
  unreadCount = 0,
}) {
  const headerConfig = useHeaderConfig();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const resolvedTitle = !isDashboard && headerConfig?.title ? headerConfig.title : pageTitle;
  const initials = user?.name?.charAt(0)?.toUpperCase() || 'U';

  const handleBack = () => {
    if (!headerConfig?.backTo) return;
    if (typeof headerConfig.backTo === 'function') headerConfig.backTo();
    else onNavigate?.(headerConfig.backTo);
  };

  const renderNotificationsAndAvatar = () => (
    <div className="hidden lg:flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onToggleNotifs}
        aria-label="Open notifications"
        className="relative flex items-center justify-center size-11 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget transition-all cursor-pointer"
      >
        <HugeIcon icon={Notification03Icon} size={18} />
        {unreadCount > 0 && (
          <span
            className="absolute right-2.5 top-2.5 size-2.5 rounded-full ring-2 ring-b-surface2"
            style={{ background: 'var(--accent, var(--primary-01))' }}
          />
        )}
      </button>

      <button
        type="button"
        onClick={onToggleProfile}
        aria-label="Open user profile menu"
        className="relative flex items-center justify-center size-11 rounded-full p-0.5 transition-transform active:scale-95 cursor-pointer"
        style={{ background: 'var(--accent, var(--primary-01))' }}
      >
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-b-surface2 border-2 border-b-surface2">
          {user?.avatarUrl && !imgFailed ? (
            <img
              src={user.avatarUrl}
              alt={user?.name || 'Profile'}
              className="size-full object-cover"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <span
              className="flex h-full w-full items-center justify-center text-sub-title-2 font-bold"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent-text)',
              }}
            >
              {initials}
            </span>
          )}
        </div>
      </button>
    </div>
  );

  return (
    <header
      className={`lg:fixed lg:top-0 lg:right-0 lg:left-0 relative z-20 bg-b-surface1 transition-[left,background-color] duration-250 ease-out ${
        sidebarCompact ? 'xl:left-22' : 'xl:left-85 max-4xl:xl:left-70 max-3xl:xl:left-60'
      }`}
    >
      <div className="center-with-sidebar flex items-center justify-between min-h-22 max-md:min-h-16 py-2 gap-3">
        {/* Left: Intuitive Collapse/Expand Sidebar Icon + Optional Back + Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Close navigation drawer' : sidebarCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            className="flex items-center justify-center size-11 max-md:size-10 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget transition-colors shrink-0 cursor-pointer"
          >
            <HugeIcon icon={sidebarCompact ? PanelLeftOpenIcon : PanelLeftCloseIcon} size={18} className="hidden xl:block" />
            <HugeIcon icon={sidebarOpen ? Cancel01Icon : Menu01Icon} size={18} className="xl:hidden" />
          </button>

          {!isDashboard && headerConfig?.backTo && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="flex items-center justify-center size-10 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget transition-colors shrink-0 cursor-pointer"
            >
              <HugeIcon icon={ArrowLeft01Icon} size={17} />
            </button>
          )}

          <div className="min-w-0 flex items-center gap-2.5">
            <h1 className="truncate text-h4 max-lg:text-h5 max-md:text-h6 text-t-primary">
              {resolvedTitle}
            </h1>
            {isDashboard && planLabel && (
              <span className="hidden sm:inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--accent)]/25">
                {planLabel}
              </span>
            )}
          </div>
        </div>

        {/* Right: Dashboard Mode vs Dynamic Per-Page Action Bar */}
        {isDashboard ? (
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:block">
              <HeaderSearch onNavigate={onNavigate} />
            </div>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((p) => !p)}
              aria-label="Search"
              className="md:hidden flex items-center justify-center size-10 rounded-full bg-b-surface2 border border-s-subtle text-t-secondary hover:text-t-primary shadow-widget cursor-pointer"
            >
              <HugeIcon icon={Search01Icon} size={18} />
            </button>

            {renderNotificationsAndAvatar()}
          </div>
        ) : (
          <div className="flex items-center gap-2 max-md:gap-1.5 shrink-0">
            {headerConfig?.hasRefresh && (
              <Button
                type="button"
                variant="stroke"
                size="sm"
                icon={RefreshIcon}
                loading={Boolean(headerConfig.refreshing)}
                onClick={headerConfig.onRefresh}
                aria-label="Refresh page"
              >
                <span className="max-md:hidden">Refresh</span>
              </Button>
            )}

            {headerConfig?.exportOptions?.length > 0 && (
              <ExportDropdown options={headerConfig.exportOptions} />
            )}

            {headerConfig?.extraActions}

            {headerConfig?.primaryAction && (
              <Button
                type="button"
                variant={headerConfig.primaryAction.variant || 'primary'}
                size="sm"
                icon={headerConfig.primaryAction.icon}
                loading={Boolean(headerConfig.primaryAction.loading)}
                disabled={Boolean(headerConfig.primaryAction.disabled)}
                onClick={headerConfig.primaryAction.onClick}
              >
                {headerConfig.primaryAction.shortLabel ? (
                  <>
                    <span className="max-sm:hidden">{headerConfig.primaryAction.label}</span>
                    <span className="sm:hidden">{headerConfig.primaryAction.shortLabel}</span>
                  </>
                ) : (
                  headerConfig.primaryAction.label
                )}
              </Button>
            )}

            {renderNotificationsAndAvatar()}
          </div>
        )}
      </div>

      {isDashboard && mobileSearchOpen && (
        <div className="md:hidden absolute top-[calc(100%+0.5rem)] left-3 right-3 z-50 p-2 rounded-3xl bg-b-surface2 border border-s-subtle shadow-dropdown animate-slide-up">
          <HeaderSearch autoFocus onNavigate={onNavigate} onCloseMobile={() => setMobileSearchOpen(false)} />
        </div>
      )}
    </header>
  );
}
