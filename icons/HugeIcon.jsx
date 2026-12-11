'use client';

import React from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Add01Icon,
  AlertCircleIcon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  BookOpen01Icon,
  Building03Icon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  ChartHistogramIcon,
  ChartLineData01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  CreditCardIcon,
  DashboardSquare01Icon,
  Delete02Icon,
  Download04Icon,
  File02Icon,
  FilterHorizontalIcon,
  Globe02Icon,
  Home01Icon,
  HourglassIcon,
  Location01Icon,
  LockPasswordIcon,
  Logout03Icon,
  Mail01Icon,
  Megaphone01Icon,
  Menu01Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  Mortarboard02Icon,
  Notification03Icon,
  PencilEdit02Icon,
  QrCodeIcon,
  Search01Icon,
  SecurityCheckIcon,
  Settings01Icon,
  SparklesIcon,
  Sun03Icon,
  Tick02Icon,
  Upload04Icon,
  UserGroupIcon,
  UserIcon,
  ViewIcon,
  ViewOffSlashIcon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons';

/**
 * Verified semantic registry mapping UI concepts to @hugeicons/core-free-icons exports.
 * Rule: Always resolve icon names from @hugeicons/core-free-icons. Never hand-draw SVGs.
 */
export const ICON_REGISTRY = {
  // Navigation & Core
  dashboard: DashboardSquare01Icon,
  home: Home01Icon,
  menu: Menu01Icon,
  more: MoreHorizontalIcon,
  'more-vertical': MoreVerticalIcon,

  // Entities & People
  building: Building03Icon,
  users: UserGroupIcon,
  user: UserIcon,
  profile: UserIcon,
  academics: Mortarboard02Icon,
  book: BookOpen01Icon,

  // Finance & Analytics
  'credit-card': CreditCardIcon,
  wallet: Wallet01Icon,
  chart: ChartHistogramIcon,
  'chart-line': ChartLineData01Icon,

  // Actions
  search: Search01Icon,
  filter: FilterHorizontalIcon,
  plus: Add01Icon,
  add: Add01Icon,
  edit: PencilEdit02Icon,
  delete: Delete02Icon,
  trash: Delete02Icon,
  copy: Copy01Icon,
  upload: Upload04Icon,
  download: Download04Icon,
  close: Cancel01Icon,
  check: Tick02Icon,
  'check-circle': CheckmarkCircle02Icon,
  eye: ViewIcon,
  'eye-off': ViewOffSlashIcon,

  // Directional
  'arrow-left': ArrowLeft01Icon,
  'arrow-right': ArrowRight01Icon,
  'arrow-up': ArrowUp01Icon,
  'arrow-down': ArrowDown01Icon,
  chevron: ArrowDown01Icon,
  'chevron-down': ArrowDown01Icon,
  'chevron-left': ArrowLeft01Icon,
  'chevron-right': ArrowRight01Icon,

  // Time, Alerts & Communication
  calendar: Calendar03Icon,
  clock: Clock01Icon,
  hourglass: HourglassIcon,
  bell: Notification03Icon,
  megaphone: Megaphone01Icon,
  alert: AlertCircleIcon,
  mail: Mail01Icon,
  phone: Call02Icon,
  location: Location01Icon,
  globe: Globe02Icon,

  // Security & System
  lock: LockPasswordIcon,
  shield: SecurityCheckIcon,
  'shield-check': SecurityCheckIcon,
  'qr-code': QrCodeIcon,
  settings: Settings01Icon,
  sparkles: SparklesIcon,
  document: File02Icon,
  sun: Sun03Icon,
  moon: Moon02Icon,
  logout: Logout03Icon,
};

const TONE_CLASSES = {
  default: 'text-t-secondary group-hover:text-t-primary',
  primary: 'text-t-primary',
  muted: 'text-t-tertiary',
  accent: 'text-[var(--accent,var(--primary-01))]',
  brand: 'text-primary-01',
  success: 'text-[#1E7B3A] dark:text-[#3DBE63]',
  danger: 'text-[#B91C1C] dark:text-[#F87171]',
  warning: 'text-[#B45309] dark:text-[#FB923C]',
  inverse: 'text-white dark:text-[#101010]',
};

/**
 * HugeIcon — Unified Hugeicons wrapper with automatic theme & state colour adjustment.
 *
 * Usage:
 *   <HugeIcon icon={Search01Icon} />
 *   <HugeIcon name="search" tone="accent" size={20} />
 *   <HugeIcon name="dashboard" active />
 */
export function HugeIcon({
  icon,
  name,
  size = 20,
  strokeWidth = 1.65,
  active = false,
  tone = 'default',
  className = '',
  ...props
}) {
  const resolvedIcon = icon || (name ? ICON_REGISTRY[name] : null) || DashboardSquare01Icon;
  const resolvedTone = active ? 'accent' : tone;
  const toneClass = TONE_CLASSES[resolvedTone] || TONE_CLASSES.default;

  return (
    <HugeiconsIcon
      icon={resolvedIcon}
      size={size}
      strokeWidth={strokeWidth}
      className={`shrink-0 transition-colors ${toneClass} ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * IconBadge — Rounded container for icons that adapts background & border colours
 * automatically across Light/Dark mode and semantic intents.
 */
export function IconBadge({
  icon,
  name,
  size = 20,
  variant = 'surface', // 'surface' | 'accent' | 'success' | 'danger' | 'warning'
  active = false,
  className = '',
}) {
  const variantClasses = {
    surface: active
      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent)]/30'
      : 'bg-b-surface1 text-t-secondary border-s-subtle group-hover:text-t-primary',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent)]/25',
    success: 'bg-[#289A48]/12 text-[#1E7B3A] dark:text-[#3DBE63] border-[#289A48]/25',
    danger: 'bg-[#DC2626]/12 text-[#B91C1C] dark:text-[#F87171] border-[#DC2626]/25',
    warning: 'bg-[#F97316]/12 text-[#B45309] dark:text-[#FB923C] border-[#F97316]/25',
  }[variant] || 'bg-b-surface1 text-t-secondary border-s-subtle';

  return (
    <span
      className={`inline-flex items-center justify-center size-10 rounded-2xl border shrink-0 transition-colors ${variantClasses} ${className}`.trim()}
    >
      <HugeIcon icon={icon} name={name} size={size} tone="inherit" className="!text-current" />
    </span>
  );
}

export default HugeIcon;

