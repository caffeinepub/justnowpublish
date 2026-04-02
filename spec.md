# JustNowPublish — PWA Transformation

## Current State
JustNowPublish is a dark-mode React/TypeScript news aggregator with breaking news hero, trending ticker, categorized sections (Tech, Finance, World, Sports), search, and newsletter footer. It runs as a standard SPA with no PWA capabilities.

## Requested Changes (Diff)

### Add
- `public/manifest.json` — Web App Manifest with name, icons, display mode (standalone), theme/background colors, start_url, and shortcuts
- `public/icons/` — App icons (192x192, 512x512, maskable) for home screen installation
- `public/sw.js` — Service Worker with:
  - Precaching of static assets (shell caching strategy)
  - Network-first with cache fallback for news content
  - Push event listener to display push notifications
  - `notificationclick` handler for notification tap actions
- `src/hooks/usePWA.ts` — Custom hook to:
  - Detect `beforeinstallprompt` event and store it
  - Expose `installApp()` function
  - Track `isInstallable`, `isInstalled` states
  - Request push notification permission and subscribe to push
  - Expose `isPushEnabled`, `requestPushPermission()` states
- Service Worker registration in `main.tsx`
- Install prompt banner/button in Navbar (shows when app is installable)
- Push notification permission request UI (small banner or modal)

### Modify
- `index.html` — Add `<link rel="manifest">`, Apple PWA meta tags (`apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `apple-touch-icon`), updated `theme-color`
- `vite.config.js` — Add `vite-plugin-pwa` for automatic service worker generation and manifest injection
- `Navbar.tsx` — Add "Install App" button that appears when PWA install is available
- `src/main.tsx` — Register service worker on load

### Remove
- Nothing removed

## Implementation Plan
1. Generate app icons (192x192, 512x512 PNG) via image generation tool
2. Write `manifest.json` with JustNowPublish branding
3. Write custom `sw.js` service worker with caching strategies and push notification support
4. Add `vite-plugin-pwa` package and update `vite.config.js`
5. Update `index.html` with manifest link and Apple PWA meta tags
6. Create `usePWA.ts` hook for install prompt + push permission management
7. Update `Navbar.tsx` to show Install App button
8. Update `main.tsx` to register service worker
9. Validate build, typecheck, lint — fix any errors
