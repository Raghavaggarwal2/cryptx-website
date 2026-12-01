# CryptX — Implementation Plan & Task Checklist

> Last updated: 2026-12-01

## Status legend
- ✅ Done & tested
- 🟡 Configured, awaiting credentials / real artifacts
- 🔲 Blocked by platform / owner decision

---

## 1. Documentation
- ✅ `docs/PRD.md`
- ✅ `docs/TRD.md`
- ✅ `docs/DISTRIBUTION.md`
- ✅ `docs/DEPLOYMENT.md`
- ✅ `docs/IMPLEMENTATION_PLAN.md` (this file)
- ✅ `docs/SECURITY_REVIEW.md`
- ✅ `.env.example`

## 2. Scaffold & tooling
- ✅ Next.js 14 (App Router), JavaScript
- ✅ Tailwind CSS, Framer Motion, Lucide React
- ✅ `next.config.mjs` security headers
- ✅ `jsconfig.json` path alias
- ✅ ESLint config

## 3. Brand & assets
- ✅ Logo (SVG) + favicon + OG image
- ✅ Illustrative app UI mockups (SVG / live HTML phone frames)
- 🟡 Real app screenshots (owner to supply; current assets are illustrative)

## 4. Library & data layer
- ✅ `lib/release.js` (fetch + validate metadata)
- ✅ `lib/platform.js` (client-side detection, non-authoritative)
- ✅ `lib/metadata.js` (site/SEO constants)
- ✅ `data/features.js`, `data/faq.js`, `data/nav.js`
- ✅ `public/releases/android/stable.json` (`available: false` safe state)
- ✅ `public/releases/ios/config.json` (`coming_soon`)

## 5. Components
- ✅ UI primitives: `Button`, `Badge`, `Card`, `Section`, `Container`,
  `SectionHeading`, `TrustPill`
- ✅ Layout: `Navbar` (responsive + theme toggle), `Footer`
- ✅ Screenshots: `PhoneFrame`, screen content components
- ✅ Sections: `Hero`, `ProductIntro`, `FeaturesShowcase`, `PrivacySection`,
  `SecurityPreview`, `HowItWorks`, `Screenshots`, `DownloadCTA`, `FaqPreview`,
  `FinalCta`
- ✅ Download: `DownloadClient` (fetch/validate/render/error/unavailable)

## 6. Pages
- ✅ `/` Home
- ✅ `/features`
- ✅ `/security`
- ✅ `/download`
- ✅ `/releases`
- ✅ `/installation`
- ✅ `/faq`
- ✅ `/privacy`
- ✅ `/terms`
- ✅ `/contact`

## 7. SEO & infra
- ✅ Per-route metadata + Open Graph + Twitter
- ✅ `sitemap.xml`, `robots.txt`, canonical URLs
- ✅ Structured data (SoftwareApplication / Organization) where useful

## 8. Release automation
- ✅ `scripts/validate-release.js`
- ✅ `.github/workflows/release.yml` (validate → checksum → cert → upload → publish)

## 9. QA
- 🟡 `npm run build` — run at end of build
- 🟡 `npm run lint`
- 🟡 Manual responsive/accessibility review (mobile/tablet/desktop)
- 🟡 Link + metadata validation

---

## Open risks / decisions
- 🔲 **Real APK**: until a genuine signed APK exists, Android download shows a
  safe "not available yet" state. No fake links.
- 🔲 **iOS path**: currently `coming_soon`. Flip to `app_store`/`eu_web` when
  eligibility is confirmed.
- 🔲 **Domain & email**: placeholders used; not fabricated.
- 🔲 **Independent audit**: not claimed. Will be added only if completed.
- 🟡 **Analytics**: disabled by default; opt-in disclosed in privacy policy.

## Build sequence
1. Docs + scaffold + install (done)
2. Assets (logo, mockups)
3. Lib + data
4. UI + layout components
5. Page assembly
6. Release script + CI
7. Build, lint, fix, manual review
8. Present
