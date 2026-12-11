'use client';

import { Add01Icon, Download04Icon, Delete02Icon, Settings01Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
import { HugeIcon } from '../icons/HugeIcon';

/**
 * Core 2.0 Pill & Circle Button Component
 * Variants: 'primary' | 'white' | 'gray' | 'stroke' | 'ghost' | 'danger' | 'success'
 * Sizes: 'xs' | 'sm' | 'md' | 'lg'
 */
export function Button({
  className = '',
  icon,
  iconRight,
  children,
  variant = 'primary',
  size = 'md',
  isCircle = false,
  loading = false,
  fullWidth = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  const sizeClass = isCircle
    ? size === 'sm'
      ? 'size-10 !px-0 rounded-full'
      : 'size-12 !px-0 rounded-full'
    : size === 'xs'
      ? 'h-8 px-3.5 rounded-2xl text-caption font-semibold gap-1.5'
      : size === 'sm'
        ? 'h-10 px-4.5 rounded-3xl text-caption font-semibold gap-2'
        : size === 'lg'
          ? 'h-13 px-8 rounded-3xl text-button gap-2.5'
          : 'h-12 px-6 rounded-3xl text-button gap-2';

  const variantClass = {
    primary: 'btn-primary border-transparent',
    white:
      'bg-b-surface2 border border-s-subtle text-t-secondary hover:text-t-primary hover:border-s-highlight shadow-widget',
    gray:
      'bg-b-surface1 border border-transparent text-t-secondary hover:text-t-primary hover:shadow-widget',
    stroke:
      'bg-transparent border border-s-stroke2 text-t-secondary hover:border-s-highlight hover:text-t-primary',
    secondary:
      'bg-transparent border border-s-stroke2 text-t-secondary hover:border-s-highlight hover:text-t-primary',
    ghost:
      'bg-transparent border border-transparent text-t-secondary hover:bg-b-highlight hover:text-t-primary',
    danger:
      'bg-[#DC2626] border border-transparent text-white hover:opacity-90 shadow-widget',
    success:
      'bg-[#1E7B3A] dark:bg-[#3DBE63] border border-transparent text-white dark:text-[#101010] hover:opacity-90 shadow-widget',
  }[variant] || 'btn-primary border-transparent';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none select-none ${sizeClass} ${variantClass} ${
        fullWidth ? 'w-full' : ''
      } ${className}`.trim()}
      {...props}
    >
      {loading ? (
        <span className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />
      ) : (
        icon && <HugeIcon icon={icon} size={size === 'xs' ? 15 : 18} tone="inherit" className="!text-current" />
      )}
      {children}
      {!loading && iconRight && (
        <HugeIcon icon={iconRight} size={size === 'xs' ? 15 : 18} tone="inherit" className="!text-current" />
      )}
    </button>
  );
}

/**
 * Sample Showcase of all Button variants, sizes, and circular icon buttons
 */
export function ButtonShowcase() {
  return (
    <div className="card p-6 space-y-5">
      <div>
        <h3 className="text-h6 text-t-primary">Buttons &amp; Actions</h3>
        <p className="text-caption text-t-secondary mt-0.5">
          Pill-shaped interactive controls with automatic Light/Dark &amp; Hugeicons contrast
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" icon={Add01Icon}>Create Workspace</Button>
        <Button variant="white" icon={Download04Icon}>Export CSV</Button>
        <Button variant="stroke">Secondary</Button>
        <Button variant="gray">Subtle Gray</Button>
        <Button variant="ghost">Ghost Action</Button>
        <Button variant="success" icon={CheckmarkCircle02Icon}>Approve</Button>
        <Button variant="danger" icon={Delete02Icon}>Delete</Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-s-subtle">
        <Button size="xs" variant="stroke">Extra Small</Button>
        <Button size="sm" variant="primary">Small</Button>
        <Button size="md" variant="primary">Medium</Button>
        <Button size="lg" variant="primary">Large</Button>
        <Button isCircle variant="white" icon={Settings01Icon} aria-label="Settings" />
        <Button isCircle size="sm" variant="primary" icon={Add01Icon} aria-label="Add" />
        <Button variant="primary" loading>Saving...</Button>
      </div>
    </div>
  );
}

export default Button;

