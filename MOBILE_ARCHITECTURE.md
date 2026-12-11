# Mobile Phone Architecture & 3D Component Guide (`< 768px`)

This document defines the standalone **Phone View Architecture (`< 768px`)** inside `ui-template/mobile/`. Desktop views (`>= 768px`) remain 100% untouched; only navigation shells, Home, dedicated mobile routes, and full-screen glass action flows adapt for phone ergonomics.

---

## 1. Folder Structure (`ui-template/mobile/`)

```text
ui-template/
├── layout/
│   └── MobileBottomBar.jsx                 # Fixed 5-slot phone bottom bar (only fixed bar on phone)
├── mobile/
│   ├── index.js                            # Barrel export for all hooks, components, and example pages
│   ├── hooks/
│   │   ├── useIsMobile.js                  # Reactive (max-width: 767px) breakpoint hook
│   │   ├── useVisibleViewport.js           # visualViewport docking & scrollFieldIntoView helper
│   │   ├── numberPadUtils.js               # pressKey() & formatDisplayNumber() pure helpers
│   │   ├── mobileDateUtils.js              # toDateKey(), fromDateKey() & prettyDate() helpers
│   │   ├── formatBytes.js                  # formatBytes() helper (B, KB, MB, GB) for Offline Storage UI
│   │   ├── sampleMobileActivity.js         # Sample ledger activity fixtures for MobileRecentActivity
│   │   └── pop.js                          # 3D toast pub/sub store (pop.added/deleted/downloaded/info/error/draft)
│   ├── services/                           # Android APK / Capacitor / WebView native abstraction layer (see ANDROID_APK_ARCHITECTURE.md)
│   │   ├── index.js
│   │   ├── device.js                       # Platform detect, vibrate, shareContent, registerBackButtonHandler, getAppVersion
│   │   ├── network.js                      # isOnlineNow, getNetworkStatus, subscribeNetworkStatus
│   │   ├── camera.js                       # capturePhoto (Capacitor Camera -> validated input capture fallback)
│   │   ├── fileManager.js                  # APK-safe downloadBlobFile, pickFile, validateFile
│   │   └── notifications.js                # Push permission, FCM token listener, web fallback
│   ├── components/
│   │   ├── GlassSheet.jsx                  # Full-screen 3D blurred glass modal with StrictMode history handling
│   │   ├── PopToast.jsx                    # <PopHost /> 3D toast stack with hold-to-pause timer
│   │   ├── NumberPad.jsx                   # Docked 3-column numeric keypad (digits, '.', backspace, long-press clear)
│   │   ├── ActionIcons.jsx                 # Animated inline SVGs + IconActionButton (spinner + disabled guard)
│   │   ├── MobilePagination.jsx            # Swipeable 3D track/knob pagination (no page-jump input)
│   │   ├── MobileSyncIndicator.jsx         # Clickable header Cloud Sync SVG (syncPercent %, synced/pending/offline + dot)
│   │   ├── MobileActionCards.jsx           # 2-zone ActionCards carousel (.qa-*) with active-only SVG art, View all, + slim Export bar
│   │   ├── MobileRecentActivity.jsx        # Segmented Sales/Payments tabs + hairline-separated .kact-panel + View all footer
│   │   ├── MobileAccordionCard.jsx         # Single-open 3D expandable detail card
│   │   ├── MobileDatePicker.jsx            # Dual 3D From/To date boxes + inline month grid calendar
│   │   ├── MobileExportSheet.jsx           # Master 3D PDF report picker -> dynamic filter reveal -> animated download
│   │   └── MobileQuickSearchSheet.jsx      # Quick counter price/stock/balance BottomSheet
│   └── pages/                              # Separate, framework-agnostic < 768px example page blueprints
│       ├── MobileHomePageExample.jsx       # Action-First Phone Home (.qa-* carousel + Export bar + .kact-panel)
│       ├── MobileSearchPageExample.jsx     # Sticky Search + 3-Button Directory Bar + Grouped Calm Results + Pagination
│       ├── MobileNotificationsPageExample.jsx # Sticky Filter/Action bar + Grouped 3D Alert cards + Revoke session
│       ├── MobileCreateOrderPageExample.jsx# Customer search + "+ Product" GlassSheet + Cash/Online + Docked Total/Pad
│       ├── MobileDetailPageExample.jsx     # Back + Invoice/Edit Header + Customer card + Single-Open Items + Payment Card
│       ├── MobileProfilePageExample.jsx    # No Back / Settings+Devices SVG + Hero + Device 2x2 + Appearance + Drafts + Sign Out
│       ├── MobileSettingsPageExample.jsx   # Back + Single Refresh SVG + Offline Data Range & Download % + Device Sessions + Email/Password
│       └── MobileDraftsPageExample.jsx     # Back + Download/Refresh SVG (No Header Sync) + Manual Sync Card + Draft List
├── pwa/                                    # Android-ready PWA blueprints (manifest.template.json, secure sw.template.js)
└── ANDROID_APK_ARCHITECTURE.md             # Full Android WebView / Capacitor / TWA conversion & security architecture
```

---

## 2. Core Architectural Rules

### 2.1 Breakpoint Switching (`useIsMobile`)
- Trigger phone mode strictly below `768px` (`window.matchMedia('(max-width: 767px)')`).
- Keep main router trees mounted in the **same React tree slot** across width changes so rotating a phone between portrait and landscape never clears a half-filled form.
- Never block desktop routes with mobile-only blocker screens; keep full PC URLs accessible from notification deep-links and search shortcuts, while keeping mobile chrome uncluttered.

### 2.2 Fixed Chrome Rule & `MobileBottomBar`
- Header and Sidebar **never** use `position: fixed` or `sticky` on `< 768px` (they scroll naturally with the page, except intentional in-page sticky toolbars like Search or Notification filter pills).
- **Only `MobileBottomBar` stays fixed at the bottom** (`md:hidden`) and auto-hides whenever `visualViewport` detects an open soft keyboard.
- **5 Bottom Bar Slots**:
  1. **Home** (`/` or `/dashboard`)
  2. **Search** (`/search` or opens `MobileQuickSearchSheet`)
  3. **Raised Center Primary FAB** (e.g., `+ New Sale` / Create)
  4. **Alerts** (`/notifications` with unread count badge)
  5. **Profile** (`/profile`) — **Standing rule**: wrap the user avatar/initials inside the exact same `.kbar-key` active container as every other tab so Profile shares the unified active/inactive indicator (never wrap Profile in a standalone blue `.kbar-avatar` circle). Attach a pending-draft indicator dot beside it when needed.

### 2.3 Per-Page Phone Header Contract (`< 768px`)

Each mobile route defines an explicit top bar layout so buttons never duplicate across Header and Page body:

| Screen | Left Back Button | Title | Right Header Slots | Notes |
| --- | --- | --- | --- | --- |
| **5 Main Tabs** (`Home`, `Search`, `Create`, `Notifications`, `Profile`) | **Hidden** | Route / Brand title | Page-specific (see below) | Users switch between main tabs via `MobileBottomBar`. |
| **Home** (`MobileHomePageExample`) | Hidden | Brand short name | Clickable `MobileSyncIndicator` | Tapping Sync runs manual export sync when `.ksync-dot` shows pending drafts. |
| **Profile** (`MobileProfilePageExample`) | Hidden | `Profile` | **Animated Settings & Devices SVG** (replaces Sync) | Navigates directly to `/settings`. |
| **Settings & Devices** (`MobileSettingsPageExample`) | **Shown** | `Settings` | **Single Refresh SVG only** (no Sync, no duplicate in-page Refresh) | Keep header clean; page body focuses on Device Sessions + Account Email/Password. |
| **Offline Drafts** (`MobileDraftsPageExample`) | **Shown** | `Offline Drafts` | **Download Backup SVG + Refresh SVG** (no Header Sync) | Sync action lives prominently inside the large in-page 3D Sync Card. |
| **Order / Sale Detail** (`MobileDetailPageExample`) | **Shown** | Order code (e.g. `INV-1042`) | **Download Invoice SVG + Edit SVG** (no Sync, no Refresh) | Destructive Delete lives cleanly at the bottom of the page. |

---

## 3. Interaction & Motion Patterns

### 3.1 `GlassSheet` & Android Back Button (`popstate`)
- `GlassSheet` renders into `#app-portal-root` (inside `[data-app]` so Light/Dark CSS variables apply automatically), locks `document.body.style.overflow`, handles `Escape`, and binds `window.visualViewport` (`useVisibleViewport`) directly onto `.kglass` so text fields and `footer` actions stay docked cleanly above the soft keyboard.
- **`StrictMode`-safe `manageHistory`**: pushing `history.pushState({ kapGlassSheet: sheetId })` uses refs + a cleanup timer (`window.setTimeout` on unmount) so React `<StrictMode>`'s double mount/unmount in development does **not** immediately `history.back()` the newly opened modal.

### 3.2 `NumberPad` + Native Keyboard Separation
- Every currency or quantity field (`Paid amount`, `Units`, `Sale price`, `Quantity`) must render as `<input type="text" inputMode="none" readOnly />` paired with `NumberPad`.
- Because `readOnly` skips native HTML5 `required` / `min` / `max` validation, **always run explicit JavaScript validation** on submit and call `scrollFieldIntoView(fieldRef.current)` + mark `.kf-err` on invalid inputs.
- Do **not** include a redundant "Done tick" inside `NumberPad` when the form submits cleanly from a docked bar or auto-closes on outside tap/scroll (`onDismissPad`). Tapping a regular text input (e.g., Search or Notes) closes `NumberPad` and lets the native keyboard open normally.

### 3.3 Calm Lists vs Primary Cards & Controls
- Reserve stronger depth and color accents (`.qa-btn`, `.kf-field`, `.kf-key`, `.kbar-fab`) for primary action buttons, inputs, and bottom docks. Keep action card surfaces clean (`.qa-card` + hairline divider + `.kact-panel` grouped rows with subtle color-coded status pills).
- Keep selectable customer/product/search rows calm (`.kcalm-row`: 60px target height, 14px radius, subtle border, light press feedback) so long scrollable lists stay visually quiet.
- For expandable line items on detail pages, lift `expandedKey` state to the parent and render `MobileAccordionCard` so opening one product card automatically collapses all others.

### 3.4 Offline-First Sync & Android Native Readiness
- **Incremental delta & full range downloads**: auto-import/delta sync on page reload drives `isSyncing` + live `syncPercent` (`%`) on `MobileSyncIndicator` (`.kap-cloud-spin`), while Settings lets users select offline Sales & Payment History range (`1 Year`, `2 Years`, `All`), preview `formatBytes(estimatedBytes)` (`Able to download`), and download with a live percentage bar.
- **Manual draft export**: local device drafts do **not** push silently without user visibility. Show the pulsing `.ksync-dot` badge on `MobileSyncIndicator` (and the large 3D Sync Card on `MobileDraftsPageExample`) whenever local device drafts await upload, resolving temporary draft customer/product IDs in dependency order.
- **Native Android Abstraction**: import camera, file downloads, network status, notifications, and back-button handling from `mobile/services/*` instead of raw browser/Capacitor APIs — see [ANDROID_APK_ARCHITECTURE.md](./ANDROID_APK_ARCHITECTURE.md) and [pwa/](./pwa/).
- **Session & Security Consistency**: login notifications carrying `data.sessionId` can trigger immediate session revocation (`DELETE` / revoke) directly from `MobileNotificationsPageExample`, marking revoked cards immediately or removing terminated boxes on `MobileSettingsPageExample`.

---

## 4. Visual Tokens, Scrollbars & Accessibility
- **Canonical 3D Accents**: Blue `#3649a8`, Green `#0f6b4f`, Amber `#a9581a`, Red `#dc2626` (close, danger, delete, unpaid, login revoke). Always consume surface and ink tokens (`bg-b-surface1`, `bg-b-surface2`, `text-t-primary`, `text-t-secondary`) for automatic Light/Dark parity.
- **Zero Visible Scrollbars**: `.no-scrollbar` hides webkit/Firefox scrollbars across `.kpop-rail`, `.kglass-body`, and mobile drawers while preserving touch scroll momentum.
- **Touch Targets & Labels**: Minimum `44px × 44px` (`size-11`) on every interactive control; icon-only SVG buttons always carry explicit `aria-label`.
- **Reduced Motion**: Wrap all keyframe animations (`kai-spin`, `kni-draw`, `kx-dl-arrow`, `kprof-gear-spin-sm`, `.kbar-pop`, `.kpop-card`) inside `@media (prefers-reduced-motion: reduce)` fallbacks in `theme/globals.css`.
