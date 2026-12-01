# CryptX — Distribution Documentation

This document explains how CryptX is distributed from the official website,
with special attention to the Android APK and the iOS constraints. It is written
to be accurate and safe: it never instructs users to bypass platform security.

---

## 1. Overview

| Platform | Distribution method | Status in this build |
|----------|--------------------|----------------------|
| Android  | Official signed APK from `downloads.cryptx.example` (or official domain) | **Not yet available** — safe "coming soon" state until a genuine signed APK exists |
| iOS      | App Store **or** approved EU web distribution **or** "coming soon" | **Coming soon** — no fake install button |

The website is the official source. All download links resolve to the official
domain or an explicitly documented official download subdomain.

---

## 2. Android Distribution

### 2.1 Source of truth
`public/releases/android/stable.json` drives the download page. The site never
hardcodes version/checksum/size. If the file is missing or invalid, the page
shows an explicit unavailable state.

### 2.2 Install flow (what the website tells users)
1. Download the APK from this official site.
2. Open the downloaded file.
3. If Android asks, allow installation for your browser/file manager
   (one-time permission; the website never automates this).
4. Review the Android installation prompt carefully.
5. Complete installation and open CryptX.

The site **never** attempts to bypass Android's security prompts.

### 2.3 Verification
- **SHA-256 checksum**: shown beside the download. Used to detect accidental
  corruption and to compare files.
- **Signing certificate fingerprint**: the stronger identity check. The site
  displays the official fingerprint so users can compare it against the installed
  app's signing info.
- A verification guide for **Windows (PowerShell/CertUtil)** and **Android**
  is provided on `/installation`.

> A checksum displayed next to a file on the same (possibly compromised) website
> is **not** an independent proof of authenticity. The Android signing
> certificate is the authoritative identity signal.

---

## 3. iOS Distribution

Per Apple's rules, a normal `.ipa` file is **not** installable by the public
through a website link. The site implements an accurate, configurable state
machine:

| State | Condition | UI |
|-------|-----------|----|
| `app_store` | Approved App Store release exists | Genuine App Store badge/link |
| `eu_web` | Approved EU web distribution configured | Apple-required install package + install URL |
| `coming_soon` | Neither available | Honest "iOS version coming soon" notice |

Configuration lives in `public/releases/ios/config.json` (decoupled from UI so
the route can change later without rewriting components). The site never:
- shows a fake iOS download button,
- infers eligibility from IP geolocation alone,
- implements an unauthorized install workaround.

---

## 4. Release Storage

Recommended: Cloudflare R2 (or S3-compatible) bucket for immutable, versioned
binaries.
- Bucket write access restricted to the release CI (protected secrets).
- Files are immutable: `cryptx-<version>.apk` is never overwritten.
- Downloads served over HTTPS only.

---

## 5. Owner Actions Required

- [ ] Provide production signing key (kept in CI secret, **not** repo).
- [ ] Build & sign the first production APK.
- [ ] Supply real `sha256`, `signingCertificateSha256`, `fileSizeBytes`,
      `version`, `versionCode`, `releaseDate`, `minimumAndroidVersion`.
- [ ] Decide iOS path (App Store vs EU web vs coming soon).
- [ ] Configure the official domain + download subdomain + storage bucket.
