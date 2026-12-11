// Hooks & Pure Helpers
export { useIsMobile } from './hooks/useIsMobile';
export { useVisibleViewport, scrollFieldIntoView } from './hooks/useVisibleViewport';
export { pressKey, formatDisplayNumber } from './hooks/numberPadUtils';
export { prettyDate } from './hooks/mobileDateUtils';
export { formatBytes } from './hooks/formatBytes';
export { SAMPLE_MOBILE_SALES, SAMPLE_MOBILE_PAYMENTS } from './hooks/sampleMobileActivity';
export { pop, subscribePop } from './hooks/pop';

// Native / Android WebView / Capacitor Abstraction Services
export * from './services';

// Reusable 3D Phone Components
export { default as GlassSheet } from './components/GlassSheet';
export { default as PopHost } from './components/PopToast';
export { default as NumberPad } from './components/NumberPad';
export {
  SpinnerIcon,
  AddUnitsIcon,
  ConfirmIcon,
  SaveDraftIcon,
  CancelIcon,
  ChangeIcon,
  IconActionButton,
} from './components/ActionIcons';
export { default as MobilePagination } from './components/MobilePagination';
export { MobileSyncIndicator } from './components/MobileSyncIndicator';
export { MobileActionCards } from './components/MobileActionCards';
export { MobileRecentActivity } from './components/MobileRecentActivity';
export { default as MobileAccordionCard } from './components/MobileAccordionCard';
export { default as MobileDatePicker } from './components/MobileDatePicker';
export { default as MobileExportSheet } from './components/MobileExportSheet';
export { MobileQuickSearchSheet } from './components/MobileQuickSearchSheet';

// Separate Phone Example Pages (< 768px Blueprints)
export { default as MobileHomePageExample } from './pages/MobileHomePageExample';
export { default as MobileSearchPageExample } from './pages/MobileSearchPageExample';
export { default as MobileNotificationsPageExample } from './pages/MobileNotificationsPageExample';
export { default as MobileCreateOrderPageExample } from './pages/MobileCreateOrderPageExample';
export { default as MobileDetailPageExample } from './pages/MobileDetailPageExample';
export { default as MobileProfilePageExample } from './pages/MobileProfilePageExample';
export { default as MobileSettingsPageExample } from './pages/MobileSettingsPageExample';
export { default as MobileDraftsPageExample } from './pages/MobileDraftsPageExample';
