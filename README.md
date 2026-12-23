# Learn English online

A minimal, offline-first, game-based English learning mobile app built for real conversation.

## Architecture
- **Frontend / App shell:** React + TypeScript + Vite (Capacitor-ready for Android/iOS), modular feature-based structure (`src/app`, `src/core`, `src/design-system`, `src/features`, `src/services`).
- **Offline-first & zero-cost:** Device storage is the primary DB; inline SVGs for icons/visuals; built-in device speech synthesis for audio; lazy-loaded chunks and service worker caching.
- **Planned card-free cloud stack:** Cloudflare Pages + Workers + D1 (`learn-english-online-db`), Firebase Spark (Auth, FCM, light Firestore), and Spring Boot on Render free tier.

## Scripts
- `npm run dev` — start local dev server (`-- --host` for phone preview)
- `npm run build` — TypeScript check and production bundle
- `npm run preview` — preview production build locally

## Environment
Copy `.env.example` to `.env.local` and fill your public `VITE_*` values. Never commit `.env.local` or Firebase Admin service account JSON files.
