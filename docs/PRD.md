# CryptX — Product Requirements Document (PRD)

> Status: **Scaffolded / Build in progress**
> Owner: CryptX project
> Last updated: 2026-12-01

This document is the product requirements baseline for the official CryptX
marketing and app-distribution website. It is derived from the project brief
and captures the decisions, scope, and open items for this build.

---

## 1. Product Vision

CryptX is a **privacy-first, local-first mobile password manager**. The website
exists to:

1. Explain CryptX clearly and build trust.
2. Document the security and privacy model in accessible language.
3. Be the **official source** for CryptX downloads and releases.

**Brand tagline:** *Your secrets. Your control.*

**Hero headline:** *Your passwords. Your device. Your control.*

### Core messages

- Your passwords belong to you.
- Your vault stays under your control.
- CryptX works locally — no online account or cloud service required.

### Brand positioning (must feel)

Private · Secure · Minimal · Premium · Reliable · Transparent · User-controlled

**Avoid:**
- Crypto-currency / trading aesthetics.
- Generic AI SaaS look.
- Enterprise dashboard styling.
- Exaggerated security claims ("unhackable", "100% secure", unsubstantiated
  "military-grade", "impossible to compromise").

---

## 2. Product Goals

- Professional public presence for CryptX.
- Explain features and security architecture in plain language.
- Provide the **official Android APK** download directly from the site.
- Provide an **accurate iOS distribution status** (not a fake install path).
- Display current app version and release notes.
- Let visitors **verify** a downloaded Android installer.
- Provide installation instructions and troubleshooting.
- Build trust through transparent privacy/security documentation.
- Make future releases easy to publish (metadata-driven).

---

## 3. Target Audience

- Individuals who want to manage passwords locally.
- Privacy-conscious users.
- Users who do **not** want to create accounts.
- People seeking a simple alternative to cloud-dependent managers.
- Users who want control over their sensitive information.

---

## 4. Website Structure

| Page | Purpose |
|------|---------|
| `/` Home | Explain CryptX fast; convert to downloads. |
| `/features` | Detailed feature list with screenshots. |
| `/security` | Security model in accessible language. |
| `/download` | Platform-aware official download + verification. |
| `/releases` | Chronological release history. |
| `/installation` | Android/iOS install, update, checksum, troubleshooting. |
| `/faq` | Common questions, answers reflect real behavior. |
| `/privacy` | Website vs. app data; analytics; third parties. |
| `/terms` | Terms of use. |
| `/contact` | Contact + responsible vulnerability disclosure. |

### 4.1 Home page sections

1. Navigation bar (logo, Features, Security, How It Works, FAQ, Download)
2. Hero (headline, supporting text, Android CTA, Security CTA, app mockup,
   trust indicators: No account required · Offline-first · Encrypted vault)
3. Product introduction (the problem + the private vault)
4. Features showcase (8 features)
5. Privacy section (no registration, no mandatory cloud, local-first)
6. Security architecture preview (links to `/security`)
7. How CryptX Works (install → master password → recovery → add → access)
8. App screenshots (9 screens)
9. Download CTA (version, platform, size, date, button)
10. FAQ preview
11. Footer (Privacy, Security, Terms, Release Notes, Installation, Contact, ©)

---

## 5. Feature Set (website must match the app)

Implemented / planned features (do **not** invent unimplemented features):
Password Vault, Secure Notes, Password Generator, Password Health, Biometric
Unlock, Categories, Search, Encrypted Backup, Master Password Protection,
Automatic App Lock.

Future features must be marked **"Planned"**, not presented as available.

---

## 6. iOS Distribution Rules (critical)

- If an approved App Store release exists → show the genuine App Store link.
- If approved EU web distribution is configured → use Apple's required install
  package + install URL.
- If neither exists → show **"iOS version coming soon"** (accurate notice).
- **Never** show a fake iOS install button.
- **Never** infer eligibility from IP geolocation alone.
- Always show explicit Android **and** iOS choices; client-side detection only
  improves UX, it is never the sole access path.

---

## 7. Acceptance Criteria (summary)

See `IMPLEMENTATION_PLAN.md` for the tracked checklist. The build is complete
only when all required pages exist, the site is responsive and on-brand, Android
users can fetch the genuine signed APK (or see an explicit "not available yet"
state), the download page shows **verified** release metadata, iOS shows an
accurate status, **no fake/placeholder download links remain**, privacy/security
pages reflect real behavior, **no secrets are exposed**, and the site passes
functional + security checks.

---

## 8. Open / Owner-Provided Items

> These are intentionally **not** fabricated. The site ships with clearly
> labelled placeholders and safe unavailable states until the owner supplies
> the real values.

- [ ] Official production domain (e.g. `cryptx.example`, `downloads.cryptx.example`)
- [ ] Support / contact email
- [ ] Real Android signing key + produced release APK
- [ ] Real APK SHA-256 checksum
- [ ] Real APK signing certificate fingerprint
- [ ] Real APK file size / version code / release date
- [ ] Release storage bucket (R2 or equivalent) + credentials
- [ ] App Store / EU web-distribution eligibility decision for iOS
- [ ] Actual app screenshots (current mockups are illustrative UI representations)
- [ ] Independent security audit status (do **not** claim one exists yet)
