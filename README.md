# CryptX — Official Website

The official marketing and **app-distribution** website for **CryptX**, a privacy-first,
local-first mobile password manager. Built to be the trusted source for downloads and
release information.

> **Status:** Built and production-build verified. The Android APK, signing identity,
> official domain, and contact email are **owner-provided placeholders** — the site
> ships with safe "not available yet" / "coming soon" states rather than fake links.

---

## Tech stack

- **Next.js 14** (App Router) — JavaScript (no TypeScript)
- **React 18**
- **Tailwind CSS 3** (custom brand theme)
- **Framer Motion** — restrained, reduced-motion-aware animations
- **Lucide React** — icons
- No backend, no accounts, no database. The download system is driven by a
  **release-metadata file** (the single source of truth).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run validate:release   # validate release metadata
```

## Project structure

```
cryptx-website/
├── public/
│   ├── brand/            logo.svg, favicon.svg, og-image.svg
│   └── releases/        android/stable.json, ios/config.json  (source of truth)
├── src/
│   ├── app/             routes: /, /features, /security, /download,
│   │                    /releases, /installation, /faq, /privacy, /terms, /contact
│   ├── components/      layout, navigation, sections, download, screenshots, ui
│   ├── data/            features.js, faq.js, releases.js, nav (in metadata.js)
│   └── lib/             release.js (server fs), releaseMeta.js (pure), platform.js, metadata.js
├── scripts/validate-release.js
├── docs/                PRD, TRD, DISTRIBUTION, DEPLOYMENT, PLAN, SECURITY_REVIEW, ASSETS
├── .github/workflows/release.yml
└── .env.example
```

## How downloads work

1. `public/releases/android/stable.json` is the single source of truth.
2. The `/download` page (server reads metadata, client re-validates) renders:
   - when `available: true` → version, date, size, SHA-256, signing fingerprint, APK link;
   - when `available: false` → a safe **"not available yet"** state (no fake link).
3. iOS status is driven by `public/releases/ios/config.json`:
   `app_store` | `eu_web` | `coming_soon`. No fake install button is ever shown.
4. Publishing a new Android release only requires updating the metadata (via the
   GitHub Actions release workflow) — the website reflects it automatically.

Run `npm run validate:release` to check metadata before publishing.

## Owner-provided items (do not fabricate)

- Official production domain + `downloads.` subdomain
- Support / security contact email
- Production signing key + signed APK
- Real APK SHA-256, signing-certificate fingerprint, file size, version
- Release storage bucket (R2/S3) credentials
- iOS distribution decision (App Store vs EU web vs coming soon)
- Actual app screenshots (current app UI is an **illustrative** mockup set)

See `docs/ASSETS.md` for the screenshot checklist.

## Deployment

Recommended: Vercel + Cloudflare. See `docs/DEPLOYMENT.md` for the full steps,
environment variables, and the release workflow.

## Security posture

- Security headers (HSTS, CSP, nosniff, referrer, permissions-policy, frame-options)
  configured in `next.config.mjs`.
- No secrets in the client bundle; signing keys live only in CI secrets.
- Honest claims only: no "unhackable", no unsubstantiated audit claims, no fake
  download/iOS buttons. See `docs/SECURITY_REVIEW.md`.
