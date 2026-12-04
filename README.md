# DaouDi Official Portal (`DaouDi` & `DaouDi_TV`)

Official web portal and release directory for **DaouDi** (Android Smartphones & Tablets) and **DaouDi_TV** (Android TV, Google TV & TV Boxes).

## Features

- **Multilingual & RTL-ready:** English (`en`), Arabic (`ar` with automatic `dir="rtl"`), and French (`fr`), persisted locally in `localStorage`.
- **Centralized Release Manifest:** Configure APK download URLs, versions, file sizes, architecture builds (`universal`, `arm64-v8a`, `armeabi-v7a`), SHA-256 checksums, screenshots, and changelogs from `src/config/appsConfig.ts`.
- **Interactive Showcase & Guides:** Filterable screenshot gallery with keyboard-accessible lightbox, platform-specific installation guides, FAQ, and support workflow.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Build

```bash
npm run lint   # TypeScript typecheck (tsc --noEmit)
npm test       # Unit tests (node --test src/utils/appLogic.test.ts)
npm run build  # Production Vite build into dist/
```

## Publishing APK Releases

1. Update `src/config/appsConfig.ts` with your signed APK URLs (e.g. GitHub Releases), version numbers, file sizes, and SHA-256 checksums.
2. Replace preview images in `public/images/` with real app captures if desired.
3. Push to `main`; the GitHub Actions workflow (`.github/workflows/deploy.yml`) verifies `lint`, `test`, and `build` and deploys `dist/` to GitHub Pages.
