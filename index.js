// Theme & Portal Helpers
export { ThemeProvider, useTheme, getAppPortalRoot } from './theme/ThemeProvider';

// Hugeicons System
export { HugeIcon, IconBadge, ICON_REGISTRY } from './icons/HugeIcon';

// API Layer & Domain Samples
export {
  default as api,
  apiGet,
  apiPost,
  apiPut,
  apiPatch,
  apiDelete,
  getCsrfToken,
  resolveFileUrl,
} from './api/apiClient';
export { organizationsService } from './api/domain.service.sample';
export { useOrganizations } from './api/useDomainQuery.sample';

// Layout Shell
export { default as MainTemplate } from './layout/MainTemplate';
export { default as Sidebar, DEFAULT_NAV_ITEMS } from './layout/Sidebar';
export { default as Header, NotificationsDrawer, ProfileMenu } from './layout/Header';
export { HeaderProvider, useHeaderConfig, usePageHeader } from './layout/HeaderContext';
export { default as ExportDropdown } from './layout/ExportDropdown';
export { default as ContentArea, PageHeader } from './layout/ContentArea';
export { default as MobileBottomBar } from './layout/MobileBottomBar';
export { DashboardFooter, PublicFooter } from './layout/Footers';

// Core UI Components
export { Button, ButtonShowcase } from './components/Buttons';
export {
  Card,
  StatCardWithChart,
  StatCardWithoutChart,
  StatStrip,
  Percentage,
  AlertBox,
} from './components/BoxesAndCards';
export { default as TabsWithGraphs } from './components/TabsWithGraphs';
export { default as TabsWithoutGraphs, ResponsiveTabs, SAMPLE_TABS } from './components/TabsWithoutGraphs';
export { default as FilterToolbar, SearchBar, FilterDropdown } from './components/SearchAndFilters';
export { TableHeader, DataTable, Pagination } from './components/TablesAndPagination';
export { Field, Select, Checkbox, Switch, SampleFormCard } from './components/Forms';
export { SlideOverModal, CenteredModal, ModalsShowcase } from './components/ModalsView';
export { ConfirmModal } from './components/ConfirmModal';
export { BottomSheet } from './components/BottomSheet';
export { SegmentedControl } from './components/SegmentedControl';
export { EmptyState } from './components/EmptyState';
export { ToastProvider, useToast } from './components/Toast';
export {
  Spinner,
  BrandPulseLoader,
  SkeletonCard,
  SkeletonTable,
  FullPageLoader,
} from './components/Loaders';
export {
  CoreChartTooltip,
  TelemetryAreaChart,
  ComparisonBarChart,
  AllocationDonutChart,
} from './components/Graphs';

// Full-Page Desktop Templates
export { default as DashboardExamplePage } from './pages/DashboardExamplePage';
export { default as MainDetailPageExample } from './pages/MainDetailPageExample';
export { default as LoginPageExample } from './pages/LoginPageExample';
export { default as MobileHomeExamplePage } from './mobile/pages/MobileHomePageExample';

// Full Mobile Kit (`mobile/`): Hooks, 3D Components & Separate Phone Pages (< 768px)
export * from './mobile';
