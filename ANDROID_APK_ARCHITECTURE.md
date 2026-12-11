# Android APK & Mobile-Ready Conversion Architecture

This guide prepares the **Core 2.0 Web & Phone UI (`ui-template/`)** for future conversion into an **Android APK** without rewriting business logic or duplicating the codebase.

> **Do not generate an APK during template/web development.** Keep the web build decoupled through the native abstraction layer (`mobile/services/*`), PWA blueprints (`pwa/*`), and clean domain boundaries so wrapping into Android requires minimal configuration.

---

## 1. Pre-Conversion Existing Architecture Audit

Before modifying files or adding native wrappers for any project built on this architecture, audit the existing stack:

| Layer | Reference Stack in Project | Android WebView / TWA Implications |
| --- | --- | --- |
| **Frontend** | React 19 + Vite + React Router DOM v7 + Tailwind CSS v4 | Single-Page Application (SPA) with lazy routes; Capacitor/WebView loads `dist/` locally cleanly with `HashRouter` or standard `BrowserRouter` (`base: '/'`). |
| **Backend API** | Node.js + Express (`app.js`) + MongoDB/Mongoose | CORS allowlist must explicitly permit Capacitor origins (`https://localhost`, `http://localhost`, `capacitor://localhost`) alongside production web origins over HTTPS. |
| **Auth & Sessions** | JWT Bearer tokens + device Session tracking + refresh/logout | Avoid relying solely on third-party cross-site cookies inside WebViews (`SameSite` restrictions). Prepare token storage abstraction for native Keystore/EncryptedSharedPreferences. |
| **Offline & Sync** | IndexedDB (`kap_offline` v2: `products`, `customers`, `sales`, `payments`, `drafts`, `meta`) + chunked `/api/sync/*` | Superior to raw Service Worker API caching because records can be range-scoped (`1y` / `2y` / `all`), queried offline, and purged on sign-out. |
| **File Downloads / Exports** | Blob PDFs & Excel files via `<a download="blob:...">` | **High-Risk WebView Pitfall:** Android `WebView` ignores `blob:` anchor downloads. Always route downloads through `downloadBlobFile()` (`mobile/services/fileManager.js`). |
| **Camera & Media** | Cropped owner avatar / document uploads | Plain `<input type="file">` without `accept` or Capacitor Camera permissions can fail silently on Android OS < 13 or scoped storage. Use `capturePhoto()` + server & client MIME/size checks. |
| **Back Navigation & Keyboard** | `GlassSheet`, `BottomSheet`, `NumberPad`, `MobileBottomBar` | Unhandled Android hardware Back closes the entire app; use `registerBackButtonHandler()` + `popstate` (`manageHistory`) and `useVisibleViewport()` so inputs stay above IME keyboards. |

**Cardinal Rule:** Do **not** rewrite domain services, pricing calculations, invoice generation, or offline draft state machines when preparing for Android. Layer platform compatibility underneath them.

---

## 2. Scalable Mobile-Ready Project Organization

Adapt this target structure to the active framework (`src/` for Vite/React or Next.js) without creating duplicate or empty wrapper folders:

```text
src/
├── app/                          # Thin route entrypoints / AppRouter / AppShell
├── components/
│   ├── ui/                       # Atomic primitives (Button, Card, Field, Select, ConfirmModal)
│   ├── shared/                   # Reusable composites (DataTable, Pagination, FilterToolbar, Charts)
│   └── layout/                   # MainTemplate, Header, Sidebar, MobileBottomBar, Footers
├── features/                     # Domain-encapsulated modules (sales, customers, products, settings)
│   └── <domain>/                 # constants, components/, hooks/use<Domain>.js
├── services/
│   ├── api/                      # apiClient, routes registry, domain services
│   ├── auth/                     # session token lifecycle, role guards, device tracking
│   └── mobile/                   # ← Synced from ui-template/mobile/services/
│       ├── index.js
│       ├── camera.js             # Capacitor Camera -> validated <input capture> fallback
│       ├── fileManager.js        # APK-safe downloadBlobFile, pickFile, validateFile
│       ├── notifications.js      # Push permission, token listener, notification fallback
│       ├── network.js            # Native Capacitor Network + browser online/offline listeners
│       └── device.js             # Platform detect, haptic vibrate, hardware Back, Share, App version
├── mobile/                       # Phone UI (< 768px): components/ (GlassSheet, NumberPad, .qa-* cards, .kact-* panel) + pages/
├── hooks/                        # useIsMobile, useVisibleViewport, pop, formatBytes
├── db/                           # IndexedDB offline cache + draft queue (localDB)
├── utils/                        # formatters, offlineMedia, PDF helpers
├── config/                       # Env flags, API base URL resolution (no secrets!)
└── styles/                       # globals.css (Tailwind v4 @theme + Section 8 mobile rules)

public/
├── manifest.json                 # Adapted from ui-template/pwa/manifest.template.json
├── icons/                        # icon-192.png, icon-512.png, icon-maskable-512.png
└── splash/                       # Android/PWA splash screens
```

---

## 3. Android Compatibility Standards

All mobile screens and components must honor these cross-platform requirements:

1. **Android Back Button Navigation**:
   - Every full-screen phone sheet (`GlassSheet`, `BottomSheet`, filters) pushes a history state or registers via `registerBackButtonHandler()` (`mobile/services/device.js`) so pressing the Android Back key closes the active overlay instead of navigating out or terminating the Activity.
2. **IME Soft Keyboard & `NumberPad` Ergonomics**:
   - Currency and quantity fields bind `type="text" inputMode="none" readOnly` + docked `NumberPad` so Android IME never flickers open, while text inputs bind `useVisibleViewport` + `scrollFieldIntoView` and auto-hide `MobileBottomBar`.
3. **File Uploads & Downloads in Android WebView**:
   - Never call raw `<a download>` on `Blob` URLs inside feature components. Always call `downloadBlobFile(blob, filename)` from `mobile/services/fileManager.js`: it uses `Capacitor.Plugins.Filesystem` + `Share` in Capacitor APKs, `window.AndroidBridge` in custom WebViews, and standard anchor download on desktop/mobile browsers.
4. **Camera & File Picker Access**:
   - Call `capturePhoto()` (`mobile/services/camera.js`) or `pickFile()` (`mobile/services/fileManager.js`) so MIME types (`image/jpeg`, `image/png`, `image/webp`, PDFs) and file sizes are validated consistently before uploading `FormData`.
5. **Loading, Error & Offline States**:
   - Every view checks network state via `subscribeNetworkStatus()` (`mobile/services/network.js`), renders explicit skeleton loaders during fetches, shows 3D toast feedback (`PopToast`), and falls back cleanly to IndexedDB caches when offline.
6. **Session Persistence & Device Registration**:
   - Handle `401 Unauthorized` globally via the API interceptor (clearing expired tokens and redirecting cleanly to Login without infinite retry loops) and track per-device sessions cleanly for single-device revocation.

---

## 4. PWA Configuration Blueprint (`ui-template/pwa/`)

Use the ready-to-adapt blueprint files in `ui-template/pwa/`:

- **[manifest.template.json](./pwa/manifest.template.json)**:
  - Defines `name`, `short_name`, `start_url: "/"`, `scope: "/"`, `display: "standalone"`, `orientation: "portrait"`, `theme_color`, `background_color`, and `192x192` + `512x512` (`any` and `maskable`) icons.
- **[sw.template.js](./pwa/sw.template.js)**:
  - Pre-caches only static app shell files (`/`, `/index.html`, `/manifest.json`, icons) and runtime caches immutable static assets (`script`, `style`, `font`, `image`).
  - **Strict Privacy & Security Rule:** The service worker **MUST NEVER cache** `/api/*` endpoints, requests containing an `Authorization` header, cross-origin API calls, or `POST`/`PUT`/`PATCH`/`DELETE` responses. Authenticated operational data belongs exclusively in user-scoped **IndexedDB**, cleared on logout/account switch when sensitive.

> **Audit Warning on Legacy Workbox Setup:** If an existing project (like `client/src/sw.js`) caches `GET /api/*` inside Service Worker `CacheStorage` (`kap-api-v1`), remove `/api/` SW caching and rely on explicit IndexedDB sync + auth-cleared caches before publishing a Play Store TWA/Capacitor APK.

---

## 5. Native Mobile Abstraction Layer (`ui-template/mobile/services/`)

Components never import `@capacitor/*` or read `window.AndroidBridge` directly. Instead, import reusable helpers from `mobile/services`:

| File | Exported API | Native APK Path (`window.Capacitor` / Bridge) | Web Fallback |
| --- | --- | --- | --- |
| `device.js` | `getPlatformInfo()`, `vibrate()`, `shareContent()`, `registerBackButtonHandler()`, `getAppVersion()`, `requestPersistentStorage()` | Capacitor `App` & `Share` plugins; detects `; wv)` & TWA referrer | `navigator.vibrate`, `navigator.share` / clipboard, `popstate`, `navigator.storage.persist` |
| `network.js` | `isOnlineNow()`, `getNetworkStatus()`, `subscribeNetworkStatus()` | Capacitor `Network` plugin (`getStatus`, `networkStatusChange`) | `navigator.onLine` + `navigator.connection` + `online`/`offline` events |
| `camera.js` | `capturePhoto({ maxBytes, allowedTypes, facingMode })` | Capacitor `Camera.getPhoto()` with MIME + byte-size check | Hidden `<input type="file" accept="..." capture>` with client validation |
| `fileManager.js` | `validateFile()`, `pickFile()`, `downloadBlobFile(blob, filename)` | Capacitor `Filesystem.writeFile` (`CACHE`) + `Share.share` or `AndroidBridge.saveBase64File` | Validated `<input type="file">`; Blob `<a download>` on browser |
| `notifications.js` | `getNotificationPermission()`, `requestNotificationPermission()`, `registerPushNotifications()` | Capacitor `PushNotifications` permissions, FCM token listener, foreground events | `Notification.permission` + `Notification.requestPermission()` |

---

## 6. Future APK Conversion Strategy & Recommendation

Do **not** generate an APK until the target web app uses HTTPS end-to-end and enforces the security checks in Section 7.

| Approach | How It Works | Offline / PDF / Camera Fit | Play Store & Maintenance |
| --- | --- | --- | --- |
| **1. Capacitor (Recommended)** | Bundles Vite `dist/` inside a lightweight Android Gradle shell using Android System WebView + native JS-to-Kotlin plugins. | **Best fit:** Native Filesystem/Share fixes `blob:` PDF downloads; Camera plugin + Hardware Back + Push FCM + Android Keystore token storage work reliably offline or online. | Requires `@capacitor/android` build via Android Studio / Gradle CI when native plugins change; web code updates seamlessly. |
| **2. Bubblewrap / TWA (Trusted Web Activity)** | Launches installed Chrome in fullscreen URL-bar-free mode pointing at your hosted `https://` PWA. | Chrome manages SW & IndexedDB, **but** no custom Capacitor plugins; requires exact Google Digital Asset Links (`.well-known/assetlinks.json`) and an up-to-date Chrome install on the user's phone. | Zero APK rebuilds for web deploys! Ideal only if camera/downloads work cleanly in standard mobile Chrome and users stay Chrome-connected. |
| **3. Custom Native Android WebView Wrapper** | Handwritten Kotlin `MainActivity` + `WebView` + `@JavascriptInterface`. | Full native power, **but** you must hand-maintain OAuth, file chooser `onShowFileChooser`, `DownloadListener`, SSL error dialogs, and lifecycle bugs across Android OS versions. | Highest engineering maintenance burden with little upside over Capacitor. |

### Verdict
- **Choose Capacitor** as the primary APK path for business/POS/offline-first apps relying on PDF/Excel invoice exports (`downloadBlobFile`), camera photo cropping (`capturePhoto`), hardware Back sheets (`registerBackButtonHandler`), and secure token storage.
- **Keep PWA / TWA compatibility (`pwa/manifest.template.json` + `.well-known/assetlinks.json`) intact** so web users can also install the app directly from Chrome without extra work.

---

## 7. Security Requirements

1. **No Exposed Secrets**: Never bake API keys, database URIs, JWT secrets, or Cloudinary secrets into `VITE_*` / `NEXT_PUBLIC_*` frontend variables or inside Android `strings.xml`.
2. **HTTPS Everywhere**: Enforce HTTPS for all production API requests (`VITE_API_URL`) and disallow `android:usesCleartextTraffic="true"` in release Android manifests. Ensure backend CORS explicitly allows Capacitor origins (`https://localhost`, `capacitor://localhost`) without wildcard `*` credentials.
3. **Secure Credential Storage**: On web, use `HttpOnly; Secure; SameSite` cookies or short-lived memory tokens. In native Capacitor builds, store session tokens in native encrypted storage (**Android Keystore** / `Preferences` encrypted plugin) rather than plain `localStorage`, and wipe tokens + sensitive IndexedDB user stores cleanly on logout or `401`.
4. **Expired Sessions & Auth Enforcement**: Maintain server-side RBAC (`protect`, `authorize('admin')`) and active device session checks on every endpoint; clear local session state cleanly on `401` or session cutoff.
5. **Strict File Upload Validation**: Validate image MIME type, extension, and byte limits both on client (`validateFile`, `capturePhoto`) and backend (`multer` filters + size limits).
6. **Zero SW API Caching**: Ensure `sw.template.js` never stores authenticated `/api/*` JSON responses in shared browser CacheStorage.
