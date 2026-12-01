# CryptX — Deployment Documentation

## 1. Prerequisites

- Node.js >= 18.18 (developed on 20.x).
- A GitHub repository for the site source.
- A Vercel project (recommended) or any Node host that runs `next start`.
- An official domain + (recommended) a `downloads.` subdomain.
- Cloudflare DNS/CDN in front of the site (recommended).
- Release storage bucket (R2/S3) for APKs (write access only from CI).

## 2. Environment variables

Copy `.env.example` to `.env.local` (local) or set these in the hosting
dashboard. **None of these are required for the site to build**; they only
activate release automation and optional analytics.

| Variable | Purpose | Secret? |
|----------|---------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (for metadata/sitemap) | No |
| `NEXT_PUBLIC_DOWNLOAD_BASE_URL` | Base URL for release binaries | No |
| `RELEASE_STORAGE_BUCKET` | R2/S3 bucket name | No |
| `RELEASE_STORAGE_ENDPOINT` | S3-compatible endpoint | No |
| `RELEASE_STORAGE_REGION` | Region | No |
| `RELEASE_STORAGE_ACCESS_KEY_ID` | Storage access key | **Yes** |
| `RELEASE_STORAGE_SECRET_ACCESS_KEY` | Storage secret key | **Yes** |
| `ANDROID_SIGNING_KEYSTORE_BASE64` | Base64 keystore for CI signing | **Yes** |
| `ANDROID_SIGNING_KEY_ALIAS` | Key alias | No |
| `ANDROID_SIGNING_STORE_PASSWORD` | Keystore password | **Yes** |
| `ANDROID_SIGNING_KEY_PASSWORD` | Key password | **Yes** |
| `APPROVED_SIGNING_CERT_SHA256` | Approved release cert fingerprint for CI guard | No |
| `CONTACT_EMAIL` | Public contact / disclosure email | No |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | `false` by default; `true` to enable disclosed aggregate analytics | No |

> **Never** commit `.env*.local` or any keystore. They are git-ignored.

## 3. Deploy to Vercel (recommended)

1. Push the repo to GitHub.
2. In Vercel: **New Project → Import repository**.
3. Framework preset: **Next.js** (auto-detected). Build command `next build`,
   output handled automatically.
4. Set the environment variables above (only the non-secret ones are needed for
   the first deploy; secrets are only used by the release workflow).
5. Assign the production domain and the `downloads.` subdomain.
6. Configure Cloudflare to proxy the domain (orange-cloud) and set TLS to
   Strict.

## 4. Build & run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve the production build
npm run lint         # eslint
npm run validate:release   # validate release metadata
```

## 5. Enabling production security posture

- HSTS is already sent via `next.config.mjs`. Confirm HTTPS is live before
  relying on `preload`; submit to hstspreload.org only after verification.
- Verify CSP does not break the site (see `SECURITY_REVIEW.md`).
- Ensure the storage bucket blocks public writes and serves APKs over HTTPS.

## 6. Publishing a new Android release (summary)

See `DISTRIBUTION.md` and `.github/workflows/release.yml`. In short:

1. Build & sign the APK in CI (or supply a signed APK artifact).
2. The workflow computes SHA-256, extracts the cert fingerprint, validates
   metadata, and fails on any mismatch (including cert drift).
3. On success it uploads the immutable APK and writes
   `public/releases/android/stable.json`.
4. The site immediately reflects the new version — **no manual website edit**.

Detailed steps in `.github/workflows/release.yml` comments.
