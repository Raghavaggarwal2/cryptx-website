# CryptX — Technical Requirements Document (TRD)

> Status: **Implemented (scaffold)** · See `IMPLEMENTATION_PLAN.md` for progress.
> Last updated: 2026-12-01

## 1. Technology Stack

| Concern | Choice |
|---------|--------|
| Framework | Next.js 14 (App Router) |
| Language | **JavaScript** (no TypeScript) |
| UI | React 18 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion (restrained) |
| Icons | Lucide React |
| Images | SVG mockups + `next/image` where applicable |
| Hosting | Vercel (recommended) |
| CDN/DNS | Cloudflare (recommended) |
| Release storage | Cloudflare R2 or equivalent (versioned, immutable) |
| Source control | GitHub |
| Release automation | GitHub Actions |

### Rationale

- App Router gives good SEO, server-rendered pages, and a clean route model.
- JavaScript (not TS) per product requirement; `jsconfig.json` provides path
  aliases (`@/*`).
- No backend is introduced. The site is primarily static/server-rendered with a
  small **release metadata file** as the single source of truth for downloads.
- No user accounts, no login, no payment, no vault APIs, no Firebase, no
  database.

---

## 2. Project Structure

```
cryptx-website/
├── public/
│   ├── brand/            logo.svg, favicon, og image
│   ├── screenshots/      illustrative SVG app screens
│   └── releases/         release metadata JSON (source of truth)
├── src/
│   ├── app/              routes (layout, page, features, security, download, …)
│   ├── components/       layout, navigation, sections, download, screenshots, ui
│   ├── data/             features.js, faq.js, nav.js
│   ├── lib/              release.js, platform.js, metadata.js
│   └── styles/           (globals via app/globals.css)
├── content/              security.md, privacy.md, release-notes/
├── scripts/              validate-release.js
├── docs/                 PRD, TRD, DISTRIBUTION, DEPLOYMENT, PLAN, SECURITY
├── .github/workflows/    release.yml
├── .env.example
├── next.config.mjs       (security headers, image config)
├── tailwind.config.js
└── package.json
```

---

## 3. Release Metadata Architecture

`public/releases/android/stable.json` is the **single source of truth** for the
download page. The download component fetches it, validates required fields, and
renders platform-specific info. If metadata is missing/invalid, the component
shows a safe unavailable state — **never** a broken download button.

Required fields: `platform`, `channel`, `version`, `versionCode`,
`releaseDate`, `minimumAndroidVersion`, `fileName`, `downloadUrl`,
`fileSizeBytes`, `sha256`, `signingCertificateSha256`, `status`, `available`.

**The site must never fabricate:** version, APK size, checksum, signing
fingerprint, release date, min OS, or download URL. Until a genuine production
APK exists, the shipped metadata uses `available: false` and an explicit
"coming soon / not available yet" state. Placeholder values are clearly marked.

---

## 4. Android Download Security

1. Production signing key, kept **outside** the repo.
2. No signing passwords / private keys in frontend code.
3. No debug builds for production downloads.
4. SHA-256 generated **after** final APK is built.
5. Signing certificate fingerprint recorded and displayed.
6. Versioned, immutable APKs hosted over HTTPS.
7. Published APK never overwritten under the same version.
8. Checksum + signing identity verified during release validation.

A visible checksum is shown on the download page, with a verification guide for
Windows and Android users. The page clearly states a checksum shown beside the
file is **not** an independent proof of authenticity — the signing certificate is
the stronger identity check.

---

## 5. Release Workflow (GitHub Actions)

```
Developer creates release
  → Build Android release APK
  → Sign APK
  → Run tests + release checks
  → Calculate SHA-256
  → Extract signing certificate fingerprint
  → Upload immutable APK to storage
  → Publish / update release metadata
  → Website shows new version
  → User downloads official APK
```

The workflow **must fail** if: APK missing, APK unsigned, checksum cannot be
generated, metadata incomplete, version already exists, or the signing
certificate differs from the approved release identity. It must **not**
auto-publish merely because a dev build succeeds.

---

## 6. Download Handling

Reusable `DownloadClient` component:
- Fetches current release metadata.
- Validates required fields.
- Shows platform info, size, version, checksum, correct link.
- Handles loading / error / unavailable states.
- **Never** auto-downloads; user must click.
- Tracks downloads only if analytics are enabled and disclosed.

---

## 7. Platform Detection

Client-side detection (`lib/platform.js`) only improves UX. It is **never** the
sole path to downloads. Both Android and iOS options are always shown. If
detection is uncertain, both choices are presented. Geolocation is never the sole
basis for iOS eligibility.

---

## 8. Website Security

Implemented in `next.config.mjs` headers:
- HTTPS (enforced by host; HSTS header included post-HTTPS).
- Content-Security-Policy (pragmatic, self-only, `unsafe-inline` required by
  Next hydration — see `SECURITY_REVIEW.md`).
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (camera/mic/geo disabled)
- `X-Frame-Options: SAMEORIGIN`
- No secrets in client JS; no unnecessary third-party scripts; no insecure
  redirects.

---

## 9. SEO

Per-route `metadata` (title, description, canonical, Open Graph, Twitter card),
`sitemap.xml`, `robots.txt`, structured data where appropriate, descriptive alt
text, fast rendering, correct heading hierarchy. No misleading SEO claims.

---

## 10. Performance

Mobile-first, Core Web Vitals targets, optimized images, lazy-loaded non-critical
imagery, minimal JS, restrained animation, responsive layouts, readable
contrast. No oversized video backgrounds or heavy loading animations.

---

## 11. Analytics & Privacy

Default: **no third-party tracking**. If download analytics are required, use
privacy-conscious aggregate metrics only (button clicks, platform, page views).
Never collect master passwords, vault contents, recovery keys, or notes. All
analytics/hosting logs are disclosed in the privacy policy.

---

## 12. Accessibility

Target WCAG 2.2 AA: keyboard nav, visible focus, screen-reader-friendly controls,
meaningful alt text, accessible forms, reduced-motion support, sufficient
contrast, semantic landmarks.
