# Core 2.0 Full-Stack Frontend UI Template (`ui-template/`)

A complete, self-contained, copy-paste-ready UI design system, architecture blueprint, and API integration template. Paste this folder into any React / Next.js + Tailwind CSS v4 project (or instruct an AI coding agent to read this file first) to build or migrate a full-stack frontend with consistent Light & Dark themes, Hugeicons icons, responsive layouts, strict file organization, and clean API layers.

---

## 1. Required Packages

Install these dependencies in the target frontend project before copying `ui-template/`:

```bash
npm install @hugeicons/react @hugeicons/core-free-icons recharts axios tailwindcss @tailwindcss/postcss
```

Import `theme/globals.css` in your root layout (`app/globals.css`) and wrap the application in `ThemeProvider`.

---

## 2. Included Template Files (`ui-template/`)

| Folder / File | Purpose |
| :--- | :--- |
| `theme/globals.css` | Tailwind v4 `@theme` tokens, Light & Dark mode variables (`[data-app][data-theme="light"\|"dark"]`), Plan/Role accents, card/button/scrollbar utilities, and animations. |
| `theme/ThemeProvider.jsx` | Context provider for `theme` (`light` / `dark`), `plan` accent (`starter` / `standard` / `premium` / `enterprise`), and `getAppPortalRoot()`. |
| `icons/HugeIcon.jsx` | Unified Hugeicons renderer (`<HugeIcon />` and `<IconBadge />`) + `ICON_REGISTRY` with dynamic Light/Dark and active/inactive colour adjustment. |
| `api/apiClient.js` | Production Axios client (`baseURL`, cookie/Bearer auth, CSRF header, single-flight 401 token refresh, `apiGet/Post/Put/Patch/Delete`). |
| `api/domain.service.sample.js` | Sample pure-function domain API service (`list`, `getById`, `create`, `update`, `updateStatus`, `remove`, `exportCsv`). |
| `api/useDomainQuery.sample.js` | Sample domain custom hook managing debounced search, filters, pagination, loading/error states, and mutations. |
| `layout/MainTemplate.jsx` | Complete app shell integrating `HeaderProvider`, `Sidebar`, `Header`, `ContentArea`, `MobileBottomBar`, `NotificationsDrawer`, `ProfileMenu`, `DashboardFooter`, and `#app-portal-root`. |
| `layout/HeaderContext.jsx` | Provides `HeaderProvider` and `usePageHeader({ title, backTo, exportOptions, primaryAction, onRefresh, refreshing, extraActions })` for dynamic per-page header controls. |
| `layout/ExportDropdown.jsx` | Portaled Export dropdown (`Export as PDF`, `Export as Excel`, etc.) rendered dynamically inside non-Dashboard headers. |
| `layout/Sidebar.jsx` | Collapsible desktop sidebar (`w-85` expanded, `w-22` compact icon rail with hover flyouts), invisible `.no-scrollbar` vertical scroll, and unfixed drawer on `< 1024px`. Never includes Profile, Settings, or Notifications links. |
| `layout/Header.jsx` | Borderless top bar with `PanelLeftCloseIcon`/`PanelLeftOpenIcon` sidebar toggle, Dashboard mode (search bar + quick shortcuts) vs dynamic per-page action bar (Title, optional Refresh, Export dropdown, Primary Action), Notifications bell, and User/Owner avatar (hosting the Light/Dark theme toggle inside `ProfileMenu`). Non-fixed on `< 1024px`. |
| `layout/ContentArea.jsx` | Full-width `ContentArea` container (`w-full`, edge-to-edge on wide screens without `max-w-*` caps). |
| `layout/MobileBottomBar.jsx` | The ONLY fixed bar on phone (`< 768px` / `md:hidden`): 5 slots — Home, Search, Raised Center Primary Action FAB, Alerts (badge), and Profile (avatar inside shared `.kbar-key` + optional pending dot); auto-hides while virtual keyboard is open. |
| `layout/Footers.jsx` | Both `DashboardFooter` (desktop internal status bar; hidden on `< 768px`) and `PublicFooter` (public brand footer). |
| `mobile/hooks/*` | Modular phone hooks & pure helpers: `useIsMobile` (`< 768px`), `useVisibleViewport` + `scrollFieldIntoView`, `numberPadUtils` (`pressKey`, `formatDisplayNumber`), `formatBytes`, `mobileDateUtils`, and `pop` toast store. |
| `mobile/services/*` | Android APK / Capacitor / WebView native abstraction layer (`device.js`, `network.js`, `camera.js`, `fileManager.js`, `notifications.js`) with safe web fallbacks — see [ANDROID_APK_ARCHITECTURE.md](./ANDROID_APK_ARCHITECTURE.md). |
| `mobile/components/*` | Reusable phone components: `GlassSheet`, `PopToast` (`PopHost`), `NumberPad`, `ActionIcons` (`IconActionButton`), `MobilePagination`, `MobileSyncIndicator` (live `%` + `.ksync-dot`), `MobileActionCards` (`.qa-*`), `MobileRecentActivity` (`.kact-*`), `MobileAccordionCard`, `MobileDatePicker`, `MobileExportSheet`, and `MobileQuickSearchSheet`. |
| `pwa/*` | Android-ready PWA blueprints: [manifest.template.json](./pwa/manifest.template.json) (`standalone`, 192/512 icons) and secure [sw.template.js](./pwa/sw.template.js) (static shell only; never caches `/api/*` or `Authorization`). |
| `components/Buttons.jsx` | Pill, circle, icon-only, loading, and semantic buttons (`primary`, `white`, `gray`, `stroke`, `ghost`, `danger`, `success`). |
| `components/BoxesAndCards.jsx` | `Card`, `StatCardWithChart`, `StatCardWithoutChart`, `StatStrip`, `Percentage`, and `AlertBox`. |
| `components/TabsWithGraphs.jsx` | 4 interactive KPI sparkline cards acting as tabs coupled to a Recharts `AreaChart` below them. |
| `components/TabsWithoutGraphs.jsx` | Responsive segmented tabs (`ResponsiveTabs`) that show **icon + label on desktop** and **icon-only on mobile (`max-md`)**. |
| `components/SegmentedControl.jsx` | Pill filter/time-range switcher with optional icon and count badges. |
| `components/SearchAndFilters.jsx` | `SearchBar`, portaled `FilterDropdown`, icon filter toggles, and `FilterToolbar`. |
| `components/TablesAndPagination.jsx` | `TableHeader`, `DataTable` (checkboxes, initials avatar badges, mobile card renderer, empty state), and `Pagination` (with page jump form). |
| `components/Forms.jsx` | `Field` (pill input & rounded textarea), portaled `Select`, `Checkbox`, `Switch`, and `SampleFormCard`. |
| `components/ModalsView.jsx` | `SlideOverModal` (right side) and `CenteredModal` (centered) with blurred backdrops and body scroll lock. |
| `components/ConfirmModal.jsx` | Confirmation dialog replacing native `window.confirm` / `alert`. |
| `components/BottomSheet.jsx` | Swipeable mobile bottom sheet with Android Back button (`popstate`) dismissal and `manageHistory` option. |
| `components/EmptyState.jsx` | Standardized centered empty-state panel with icon, message, and optional CTA. |
| `components/Toast.jsx` | Portaled toast notification system (`ToastProvider` + `useToast()`). |
| `components/Loaders.jsx` | `Spinner`, `BrandPulseLoader`, `SkeletonCard`, `SkeletonTable`, and `FullPageLoader`. |
| `components/Graphs.jsx` | `TelemetryAreaChart`, `ComparisonBarChart`, `AllocationDonutChart`, and `CoreChartTooltip`. |
| `pages/DashboardExamplePage.jsx` | Full dashboard page combining all components end-to-end. |
| `mobile/pages/*` | 8 dedicated `< 768px` Phone Example Pages (`MobileHomePageExample`, `MobileSearchPageExample`, `MobileNotificationsPageExample`, `MobileCreateOrderPageExample`, `MobileDetailPageExample`, `MobileProfilePageExample`, `MobileSettingsPageExample`, `MobileDraftsPageExample`) — documented in [MOBILE_ARCHITECTURE.md](./MOBILE_ARCHITECTURE.md). |
| `pages/MainDetailPageExample.jsx` | Full entity detail page (breadcrumbs, profile banner, capacity cards, responsive icon-only-on-mobile tabs, chart, edit drawer). |
| `pages/LoginPageExample.jsx` | Split-screen Login + 2FA verification page with Light/Dark support. |

---

## 3. Target Project Directory Architecture (How to Organize Files)

When building or migrating a full-stack frontend, AI agents **must** organize code into this exact modular directory structure:

```text
src/ (or client-next/)
├── app/                                 # Next.js App Router THIN entry pages ONLY (<= 25 lines each)
│   ├── layout.jsx                       # Root HTML + ThemeProvider + globals.css
│   ├── globals.css                      # Copied from ui-template/theme/globals.css
│   ├── (auth)/
│   │   └── login/page.jsx               # Renders <LoginView />
│   └── (portals)/
│       └── admin/
│           ├── layout.jsx               # AuthGuard + MainTemplate shell
│           ├── page.jsx                 # Renders <AdminDashboardView />
│           ├── students/
│           │   ├── page.jsx             # Renders <StudentsDirectoryView />
│           │   └── [id]/page.jsx        # Renders <StudentDetailView />
│           └── finance/page.jsx         # Renders <FinanceOverviewView />
│
├── components/
│   ├── icons/
│   │   └── HugeIcon.jsx                 # Unified Hugeicons wrapper & ICON_REGISTRY
│   ├── layout/
│   │   ├── MainTemplate.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── ContentArea.jsx
│   │   ├── MobileBottomBar.jsx
│   │   ├── Footers.jsx
│   │   └── navConfig.js                 # Role-based sidebar links & Hugeicons mapping
│   ├── ui/                              # Atomic UI primitives (<= 120 lines/file)
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Field.jsx
│   │   ├── Select.jsx
│   │   ├── Checkbox.jsx
│   │   ├── Switch.jsx
│   │   ├── Modal.jsx                    # SlideOverModal & CenteredModal
│   │   ├── Spinner.jsx
│   │   └── index.js
│   ├── shared/                          # Reusable multi-part molecules (<= 150 lines/file)
│   │   ├── StatCardWithChart.jsx
│   │   ├── StatCardWithoutChart.jsx
│   │   ├── StatStrip.jsx
│   │   ├── TabsWithGraphs.jsx
│   │   ├── ResponsiveTabs.jsx
│   │   ├── FilterToolbar.jsx
│   │   ├── DataTable.jsx
│   │   ├── Pagination.jsx
│   │   └── Charts.jsx
│   └── mobile/                          # Standalone < 768px phone & APK layer (see MOBILE_ARCHITECTURE.md & ANDROID_APK_ARCHITECTURE.md)
│       ├── index.js
│       ├── hooks/                       # useIsMobile, useVisibleViewport, numberPadUtils, mobileDateUtils, formatBytes, pop
│       ├── services/                    # Native APK/WebView abstraction (device, network, camera, fileManager, notifications)
│       ├── components/                  # GlassSheet, PopToast, NumberPad, ActionIcons, MobileExportSheet, MobileAccordionCard, ...
│       └── pages/                       # Separate phone page views (MobileHome, MobileSearch, MobileCreateOrder, MobileDetail, MobileProfile, MobileSettings, MobileDrafts, MobileNotifications)
│
├── pwa/                                 # Manifest & non-API-caching Service Worker templates -> copy to public/
│
├── features/                            # Domain-encapsulated business modules
│   └── <domain>/                        # e.g. students, finance, organizations, admissions
│       ├── index.js                     # Barrel export for the feature
│       ├── <domain>.constants.js        # Status maps, table columns, filter options
│       ├── services/
│       │   └── <domain>.service.js      # Pure API calls using lib/api.js (<= 120 lines)
│       ├── hooks/
│       │   └── use<Domain>.js           # State, debounced search, pagination, mutations (<= 150 lines)
│       └── components/
│           ├── <Domain>View.jsx         # Main orchestrator view (<= 180 lines, max 6 sub-components)
│           ├── <Domain>StatsCards.jsx   # KPI strip / TabsWithGraphs wrapper
│           ├── <Domain>Table.jsx        # Domain-specific table columns & row formatting
│           ├── <Domain>CreateDrawer.jsx # Right-side slide-over creation form
│           ├── <Domain>EditDrawer.jsx   # Right-side slide-over edit form
│           ├── <Domain>DeleteModal.jsx  # Centered confirmation modal
│           └── tabs/                    # Required when a detail page has 2+ tabs
│               ├── OverviewTab.jsx
│               ├── BillingTab.jsx
│               └── AuditTrailTab.jsx
│
├── lib/
│   ├── api.js                           # Copied from ui-template/api/apiClient.js
│   ├── formatters.js                    # Currency, date, phone formatting helpers
│   └── useDebounce.js
│
├── providers/
│   └── ThemeProvider.jsx                # Copied from ui-template/theme/ThemeProvider.jsx
│
└── store/
    └── authStore.js                     # Global auth user, role, token/session state
```

---

## 4. Maximum File Size, Component Count & Splitting Limits

AI agents must strictly enforce these ceilings so no monolithic files are ever created:

| File Category | Max Lines | Max Components / Handlers | Splitting Rule |
| :--- | :--- | :--- | :--- |
| **Route Pages** (`app/.../page.jsx`) | **<= 25 lines** | 1 thin wrapper | Never put `useState`, `useEffect`, API calls, or table markup in `app/`. Render `<FeatureView />` only. |
| **Atomic UI** (`components/ui/*.jsx`) | **<= 120 lines** | 1 exported UI primitive | Keep styling & props generic; zero domain/API logic. |
| **Shared Molecules** (`components/shared/*.jsx`) | **<= 150 lines** | 1 primary component | Extract tooltips or sub-items if approaching 150 lines. |
| **Feature Orchestrator** (`<Domain>View.jsx`) | **<= 180 lines** | Composes **max 5–6 child components** | Delegate stats, table, filters, and each drawer/modal into separate files inside `features/<domain>/components/`. |
| **Feature Sub-Components** (`*Table.jsx`, `*Drawer.jsx`, `*Tab.jsx`) | **<= 150 lines** | **1 component per file** | If a drawer form exceeds 150 lines, extract form fields into `<Entity>FormFields.jsx`. If a detail view has multiple tabs, put every tab in `components/tabs/<Name>Tab.jsx`. |
| **API Services** (`services/<domain>.service.js`) | **<= 120 lines** | 1 exported service object | Group endpoints by domain resource (`list`, `getById`, `create`, `update`, `remove`). |
| **Custom Hooks** (`hooks/use<Domain>.js`) | **<= 150 lines** | 1 primary hook (+ optional `use<Entity>Detail`) | Split list queries and detail/mutation hooks if the file exceeds 150 lines. |

---

## 5. Strict Naming Conventions

| Artifact | Pattern | Example |
| :--- | :--- | :--- |
| Feature Folder | `kebab-case` or `camelCase` domain noun | `features/students/`, `features/payment-proofs/` |
| Feature Main View | `<Domain>View.jsx` or `<Domain>DetailView.jsx` | `StudentsView.jsx`, `StudentDetailView.jsx` |
| KPI / Chart Section | `<Domain>StatsCards.jsx` | `CollegesStatsCards.jsx`, `FinanceStatsCards.jsx` |
| Table Component | `<Entity>Table.jsx` | `StudentsTable.jsx`, `InvoicesTable.jsx` |
| Right-Side Drawer | `<Action><Entity>Drawer.jsx` or `<Entity><Action>Drawer.jsx` | `CreateStudentDrawer.jsx`, `CollegeEditDrawer.jsx` |
| Centered Confirm Modal | `<Action><Entity>Modal.jsx` | `DeleteStudentModal.jsx`, `ApprovePaymentModal.jsx` |
| Detail Page Tabs | `<TabName>Tab.jsx` inside `components/tabs/` | `OverviewTab.jsx`, `BillingTab.jsx`, `AuditTrailTab.jsx` |
| Domain Service | `<domain>.service.js` exporting `<domain>Service` | `students.service.js` → `studentsService` |
| Domain Hook | `use<Domain>.js` exporting `use<Domain>` | `useStudents.js` → `useStudents` |
| Constants / Config | `<domain>.constants.js` | `students.constants.js` |

---

## 6. API Calls & Data Flow Architecture

### Rule 1 — Strict 4-Layer Separation
Never call `axios` or `fetch` inside a `.jsx` component or `app/**/page.jsx`. Always wire data through these 4 layers:

```text
1. lib/api.js                      (Axios instance, auth/CSRF headers, 401 refresh, apiGet/Post/Put/Patch/Delete)
        ↓
2. features/<domain>/services/     (Pure endpoint functions: studentsService.list(params))
        ↓
3. features/<domain>/hooks/        (React state: loading, error, debouncedSearch, pagination, mutations)
        ↓
4. features/<domain>/components/   (UI views: render SkeletonTable/BrandPulseLoader, DataTable, Pagination)
```

### Rule 2 — Standard Backend Response Envelope
Expect and return a consistent JSON contract across services:
```json
{
  "success": true,
  "data": [],
  "message": "Optional status message",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 142,
    "totalPages": 15
  }
}
```

### Rule 3 — Loading, Empty, and Error States
- **Initial Load**: Render `<SkeletonTable />` or `<BrandPulseLoader />` inside `<MainTemplate>`.
- **Empty Search / Filter Result**: Render `DataTable`'s built-in empty state with a `"Clear all filters"` action button.
- **Form / Drawer Mutations**: Disable submit button and pass `loading={submitting}` on `<Button variant="primary" loading={submitting}>`.
- **Search Inputs**: Always debounce (`300ms`) inside the domain hook before firing `service.list(...)`.

---

## 7. Hugeicons Rules & Automatic Colour Adjustment

### Rule 1 — Always Pick Real Icons from Hugeicons
- Every icon in the UI **must** come from `@hugeicons/react` (`<HugeiconsIcon />`) and `@hugeicons/core-free-icons` (or `<HugeIcon />` in `icons/HugeIcon.jsx`).
- **Never** hand-draw SVG icon paths or guess icon names from memory.
- **How to resolve an icon name**:
  1. Use the Hugeicons MCP server (`search_icons`, `get_icon_code`) if connected.
  2. Otherwise, search the installed package types directly:
     ```bash
     grep -i "search" node_modules/@hugeicons/core-free-icons/dist/types/index.d.ts
     ```
- Pick icons semantically matched to their feature:
  - **Dashboard / Home**: `DashboardSquare01Icon`, `Home01Icon`
  - **Search / Filter**: `Search01Icon`, `FilterHorizontalIcon`, `Cancel01Icon`
  - **Organizations / Academics**: `Building03Icon`, `Mortarboard02Icon`, `BookOpen01Icon`, `UserGroupIcon`
  - **Finance / Analytics**: `CreditCardIcon`, `Wallet01Icon`, `ChartHistogramIcon`, `ChartLineData01Icon`
  - **Actions**: `Add01Icon`, `PencilEdit02Icon`, `Delete02Icon`, `Copy01Icon`, `Download04Icon`, `Upload04Icon`
  - **Security / Auth**: `LockPasswordIcon`, `SecurityCheckIcon`, `ViewIcon`, `ViewOffSlashIcon`, `QrCodeIcon`, `Logout03Icon`
  - **Alerts / Time / Theme**: `Notification03Icon`, `Megaphone01Icon`, `AlertCircleIcon`, `Clock01Icon`, `HourglassIcon`, `Sun03Icon`, `Moon02Icon`

### Rule 2 — Icon Colour Adjustment
`HugeIcon` automatically adjusts icon colour to match Light mode, Dark mode, hover states, and active plan accents:
- **Default / Inactive**: `tone="default"` applies `text-t-secondary group-hover:text-t-primary`.
- **Active / Selected**: `active={true}` (or `tone="accent"`) applies `text-[var(--accent,var(--primary-01))]` so the icon highlights with the active theme/plan accent.
- **Inside Buttons / Badges**: Pass `tone="inherit"` (`!text-current`) so the icon inherits exact contrast-safe button ink (`#FFFFFF` on Light primary, `#101010` on Dark primary).
- **Semantic Status**: Use `tone="success" | "danger" | "warning"` or `<IconBadge variant="success | danger | warning | accent" />` for WCAG AA contrast on both `#F1F1F1`/`#FDFDFD` (light) and `#101010`/`#191919` (dark).

---

## 8. Standing Shell, Header, Sidebar & Mobile Navigation Rules

Treat the following behaviors as **default non-negotiable rules** for every project built from `ui-template/` (never revert to generic top-bar theme buttons, duplicate in-page titles, or redundant sidebar links):

1. **Theme Scoped Container**: Always wrap the shell inside `<div data-app="..." data-theme={theme} data-plan={plan}>` and keep `<div id="app-portal-root" />` inside `[data-app]` so portaled modals, drawers, export menus, and selects inherit CSS variables automatically.
2. **Account Icon & In-Menu Theme Switcher**:
   - Render the actual owner/user profile picture (`user.avatarUrl`, falling back to initials if unavailable or errored) in the top-right Header slot (desktop) and Bottom Bar Profile slot (mobile).
   - **No separate theme-toggle button in the Header.** The Light/Dark Appearance switcher lives strictly inside the `ProfileMenu` panel/dropdown.
3. **Sidebar Cleanup & Polish**:
   - **Never place Profile, Settings, or Notifications links inside the Sidebar.** They belong exclusively to the Header (`NotificationsDrawer` / `ProfileMenu`) and `MobileBottomBar`.
   - Use intuitive panel toggle icons (`PanelLeftCloseIcon` / `PanelLeftOpenIcon` on desktop; `Menu01Icon` / `Cancel01Icon` on mobile).
   - Hide the sidebar's internal scrollbar using `.no-scrollbar` while keeping vertical scrolling intact.
4. **Dynamic Per-Page Header vs Dashboard Header**:
   - **Dashboard route (`/dashboard`)**: Retains the dedicated overview/search/shortcut header.
   - **All other routes**: Call `usePageHeader({ title, backTo, exportOptions, primaryAction, onRefresh, refreshing, extraActions })` inside the page component so the top Header renders cleanly: Page Title + optional Back | optional Refresh button (only where useful) | `ExportDropdown` (`Export as PDF`, `Export as Excel`) | Primary Action button | Notifications | Profile Avatar.
5. **No Duplicate In-Page Sub-Headers or Filter Headers**:
   - **Never render duplicate `<PageHeader>` title/subtitle blocks inside page content areas.** Because the page title and primary/export/refresh actions now live dynamically in the main Header, pages must start directly with their KPI strips, filters, cards, or tables.
   - Do not add generic `"Filters"` card titles/subtitles above filter bars.
6. **Full-Width Content Area on Wide Screens**:
   - Never pass `maxWidthClass="max-w-* mx-auto"` on authenticated `<ContentArea>` wrappers inside `MainTemplate`; content must align edge-to-edge with the Header and Footer across large/ultrawide displays.
7. **Action-First Phone View & Android APK Readiness (`< 768px`, `useIsMobile` — see [MOBILE_ARCHITECTURE.md](./MOBILE_ARCHITECTURE.md) & [ANDROID_APK_ARCHITECTURE.md](./ANDROID_APK_ARCHITECTURE.md))**:
   - Header and Sidebar must **not** be fixed/sticky on mobile — they scroll naturally with the document. On phone widths (`< 768px`), omit the Sidebar drawer and `"More"` menu grid, hide `DashboardFooter` so content ends cleanly above the bar, and keep full PC routes accessible (never block URLs).
   - **Switch only navigation and Home across `768px`** (`<AppRoutes />` stays mounted in the same tree slot so rotating a phone never clears a half-filled form).
   - **Only** `MobileBottomBar` stays fixed at the bottom on scroll (`< 768px`), containing 5 slots: **Home**, **Search**, **Raised Center Primary Action FAB**, **Alerts**, and **Profile** (avatar inside the exact same `.kbar-key` active container as other tabs—never a standalone blue circle—with optional pending dot), auto-hiding when the virtual keyboard opens (`visualViewport`).
   - **Per-Page Header Contract**: Main 5 bottom-bar tabs hide Left Back; `Profile` replaces Sync with an animated Settings & Devices SVG; `Settings` renders Back + single Refresh SVG only (and body includes **Offline Data** range/size/progress bar); `Drafts` renders Back + Download Backup + Refresh (no Header Sync); `Detail` renders Back + Download Invoice + Edit only.
   - **Phone Home, Modals, Keypads & Native Bridge**: Use `.qa-*` 2-zone Action Cards + `.kact-panel` hairline Recent Activity on Home; `MobileSyncIndicator` with live `syncPercent` (`%`); `GlassSheet` (StrictMode-safe `popstate` + `registerBackButtonHandler` Back dismissal); `NumberPad` (`readOnly` `inputMode="none"` fields + JS validation); `MobileAccordionCard`; `MobileExportSheet`; `PopHost`/`pop` 3D toasts. Route camera captures, blob downloads (`downloadBlobFile`), network detection, push tokens, and back-button listeners through `mobile/services/*` so the app stays Capacitor/WebView/TWA ready, and **never cache authenticated `/api/*` responses in the PWA Service Worker** (`pwa/sw.template.js`).
8. **Surface Hierarchy & Modals**:
   - Surfaces: `bg-b-surface1` (canvas/sidebar/header), `bg-b-surface2` (cards/modals/tables/inputs), `bg-b-depth2` (recessed trays), `bg-b-pop` / `bg-b-highlight` (active/hover states).
   - Use `SlideOverModal` for desktop editors/forms, `BottomSheet` for mobile filters/pickers, and `ConfirmModal` for confirmations (never `window.confirm`), each with blurred backdrop and body scroll lock.
   - In `ResponsiveTabs`, tab labels use `<span className="max-md:hidden">` so mobile viewports display clean icon-only tabs with accessible `aria-label`/`title`.

---

## 9. Step-by-Step AI Agent Execution Protocol

When implementing or migrating a frontend UI using this folder, follow this exact sequence:

1. **Bootstrap Dependencies & Theme**: Install `@hugeicons/react`, `@hugeicons/core-free-icons`, `recharts`, `axios`, and Tailwind v4; copy `theme/globals.css`, `theme/ThemeProvider.jsx`, `icons/HugeIcon.jsx`, and `api/apiClient.js`.
2. **Install Layout & Shared UI**: Copy `layout/*` and `components/*` into `src/components/layout/`, `src/components/ui/`, and `src/components/shared/`.
3. **Create Domain API Layer First**: For each domain (`students`, `finance`, etc.), create `features/<domain>/services/<domain>.service.js` and `features/<domain>/hooks/use<Domain>.js`.
4. **Build Atomic Feature Components**: Split every feature page into `<= 150`-line components (`*StatsCards.jsx`, `*Table.jsx`, `*Drawer.jsx`, `*Modal.jsx`, `tabs/*Tab.jsx`) composed by `<Domain>View.jsx` (`<= 180` lines).
5. **Wire Thin Route Entry Pages**: Create `app/.../page.jsx` files (`<= 25` lines) that only render `<MainTemplate>` + `<FeatureView />`.
6. **Verify Hugeicons & Build**: Grep all `*Icon` imports against `node_modules/@hugeicons/core-free-icons/dist/types/index.d.ts` to guarantee zero invalid icon names, then run lint & production build.
