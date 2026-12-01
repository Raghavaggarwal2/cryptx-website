# CryptX — Security Review

> Last updated: 2026-12-01
> Scope: website (marketing + distribution). Mobile-app internals reviewed only
> insofar as the website describes them.

## 1. What the website does and does not do

- The website is a **static / server-rendered** Next.js site. There is **no
  backend, no user accounts, no login, no database, no vault API.**
- The website **never** asks visitors for a CryptX master password, recovery
  key, or vault contents.
- Downloads are driven by a **metadata file**; no binary secrets live in the
  frontend.
- Third-party scripts: **none** beyond the framework's own runtime.

## 2. Headers (implemented in `next.config.mjs`)

| Header | Value | Notes |
|--------|-------|-------|
| `X-Frame-Options` | `SAMEORIGIN` | Clickjacking protection |
| `X-Content-Type-Options` | `nosniff` | MIME sniffing prevention |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage |
| `Permissions-Policy` | camera/mic/geo disabled | No sensitive APIs used |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enable after HTTPS confirmed |
| `Content-Security-Policy` | self-only, `unsafe-inline` for script/style | See §3 |

## 3. CSP trade-off

Next.js App Router injects inline hydration scripts and relies on inline styles
for critical CSS, so a fully nonce-based CSP is not possible without a custom
runtime. The pragmatic CSP allows `script-src 'self' 'unsafe-inline'` and
`style-src 'self' 'unsafe-inline'`, restricts `object-src 'none'`, `base-uri
'self'`, `form-action 'self'`, `frame-ancestors 'self'`, and
`upgrade-insecure-requests`. No external script hosts are permitted, which
removes the main XSS/third-party-script risk. A future improvement is a
nonce-based script injection pipeline to drop `unsafe-inline`.

## 4. Download integrity

- Checksum (`sha256`) and **signing certificate fingerprint** are displayed so
  users can verify the genuine installer.
- The site explicitly tells users a same-page checksum is **not** an
  independent authenticity proof; the signing cert is the authoritative check.
- Android install instructions **never** bypass OS security prompts.
- Immutable, versioned APK files; never overwritten.

## 5. Secrets handling

- No private signing keys, store credentials, API secrets, or storage write
  credentials are in the repository or client JS.
- All such secrets live in CI/deploy environment variables (see
  `DEPLOYMENT.md`). `.env*.local` and `*.apk` are git-ignored.
- The release workflow fails if the signing certificate drifts from the approved
  identity.

## 6. Truthfulness of claims

- No claim of an independent security audit (none completed).
- No claim that biometrics directly encrypt the vault (platform-dependent; not
  asserted).
- No "unhackable / 100% secure / military-grade" language.
- iOS shows an honest availability state; no fake install button.
- Android download shows a safe unavailable state until a genuine signed APK
  exists; no placeholder/fake links.

## 7. Pending owner actions (security-relevant)

- [ ] Replace placeholder release metadata with real, signed-APK values.
- [ ] Confirm HTTPS + HSTS preload after go-live.
- [ ] Decide & document iOS distribution path.
- [ ] Supply contact email for disclosure; verify it routes to a monitored inbox.
- [ ] Optional: add a nonce-based CSP to remove `unsafe-inline`.
- [ ] Optional: add Subresource Integrity if any third-party asset is later added.
