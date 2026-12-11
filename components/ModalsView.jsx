'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Cancel01Icon, AlertCircleIcon, Settings01Icon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';
import { getAppPortalRoot } from '../theme/ThemeProvider';
import { Button } from './Buttons';

/**
 * Right-Side Slide-Over Modal / Drawer
 * - Slides in smoothly from the right (`animate-slide-left`)
 * - Blurred backdrop (`backdrop-blur-xs`)
 * - Strictly locks background scrolling (`document.body.style.overflow = 'hidden'`)
 * - Portaled inside #app-portal-root so it inherits Light/Dark & Plan accents
 */
export function SlideOverModal({
  open = false,
  onClose,
  title,
  subtitle,
  icon,
  width = 'w-full sm:max-w-lg md:max-w-xl',
  footer,
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const portalRoot = getAppPortalRoot();

  const content = (
    <div role="dialog" aria-modal="true" aria-label={title || 'Slide-over panel'} className="fixed inset-0 z-[120] flex justify-end">
      {/* Blurred Non-Scrollable Backdrop */}
      <div
        className="fixed inset-0 bg-b-surface1/75 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right-Side Panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-10 flex flex-col h-full max-h-screen ${width} bg-b-surface2 text-t-primary border-l border-s-subtle shadow-dropdown animate-slide-left overflow-hidden`}
      >
        <div className="flex items-center justify-between gap-4 px-7 py-6 border-b border-s-subtle bg-b-surface2 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <div className="flex items-center justify-center size-11 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent)]/25 shrink-0">
                <HugeIcon icon={icon} size={20} active />
              </div>
            )}
            <div className="min-w-0">
              {title && <h3 className="text-h6 text-t-primary font-bold truncate">{title}</h3>}
              {subtitle && <p className="mt-0.5 text-caption text-t-secondary truncate">{subtitle}</p>}
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="flex items-center justify-center size-11 rounded-full bg-b-surface1 border border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget cursor-pointer shrink-0"
            >
              <HugeIcon icon={Cancel01Icon} size={18} tone="inherit" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6 custom-drawer-scrollbar">{children}</div>

        {footer && (
          <div className="px-7 py-4 border-t border-s-subtle bg-b-surface2/90 backdrop-blur-xs shrink-0 flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return portalRoot ? createPortal(content, portalRoot) : content;
}

/**
 * Centered In-Place Modal
 * - Opens centered on the current viewport with blurred backdrop
 * - Locks background page scrolling while open
 */
export function CenteredModal({
  open = false,
  onClose,
  title,
  subtitle,
  icon = AlertCircleIcon,
  maxWidth = 'max-w-lg',
  footer,
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const portalRoot = getAppPortalRoot();

  const content = (
    <div role="dialog" aria-modal="true" aria-label={title || 'Dialog'} className="fixed inset-0 z-[120] flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-b-surface1/75 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-10 w-full ${maxWidth} p-7 max-md:p-5 rounded-4xl bg-b-surface2 text-t-primary border border-s-subtle shadow-dropdown animate-slide-up`}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <div className="flex items-center justify-center size-11 rounded-2xl bg-b-surface1 border border-s-subtle shrink-0">
                <HugeIcon icon={icon} size={20} active />
              </div>
            )}
            <div className="min-w-0">
              {title && <h3 className="text-h6 text-t-primary font-bold truncate">{title}</h3>}
              {subtitle && <p className="mt-0.5 text-caption text-t-secondary">{subtitle}</p>}
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="flex items-center justify-center size-10 rounded-full bg-b-surface1 border border-s-subtle text-t-secondary hover:text-t-primary shadow-widget cursor-pointer shrink-0"
            >
              <HugeIcon icon={Cancel01Icon} size={18} tone="inherit" />
            </button>
          )}
        </div>

        <div>{children}</div>

        {footer && <div className="mt-6 pt-4 border-t border-s-subtle flex items-center justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );

  return portalRoot ? createPortal(content, portalRoot) : content;
}

/**
 * ModalsShowcase — Demonstrates both Right-Side Drawer and Centered In-Place Modal
 */
export function ModalsShowcase({ onOpenDrawer, onOpenCentered }) {
  return (
    <div className="card p-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="text-h6 text-t-primary">Modals &amp; Slide-Over Drawers</h3>
        <p className="text-caption text-t-secondary mt-0.5">
          Both lock background scrolling and apply a blurred backdrop
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" icon={Settings01Icon} onClick={onOpenDrawer}>
          Open Right-Side Drawer
        </Button>
        <Button variant="stroke" icon={AlertCircleIcon} onClick={onOpenCentered}>
          Open Centered Modal
        </Button>
      </div>
    </div>
  );
}

