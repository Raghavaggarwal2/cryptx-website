# CryptX — Asset Checklist

The PRD references real CryptX mobile UI screenshots. **No real app screenshots were
available at build time**, so the website uses a set of **illustrative, on-brand app
UI mockups** (built as live HTML "phone" components in
`src/components/screenshots/PhoneFrame.jsx`). They are labelled as illustrative on the
site and are not a substitute for real product imagery.

## Screens the site currently represents with mockups

- [x] Welcome
- [x] Unlock
- [x] Dashboard
- [x] Vault
- [x] Credential detail
- [x] Password generator
- [x] Password health
- [x] Secure notes
- [x] Settings

## Owner to supply (replace mockups with real PNG/JPG screenshots)

Drop real exports into `public/screenshots/` and reference them (e.g. via `next/image`
or `<img>`) on the Features and Screenshots surfaces:

- [ ] `public/screenshots/welcome.png`
- [ ] `public/screenshots/unlock.png`
- [ ] `public/screenshots/dashboard.png`
- [ ] `public/screenshots/vault.png`
- [ ] `public/screenshots/credential.png`
- [ ] `public/screenshots/generator.png`
- [ ] `public/screenshots/health.png`
- [ ] `public/screenshots/notes.png`
- [ ] `public/screenshots/settings.png`

## Brand assets (already provided)

- [x] `public/brand/logo.svg` — CryptX shield mark
- [x] `public/brand/favicon.svg`
- [x] `public/brand/og-image.svg` — 1200×630 Open Graph image
      (replace with a 1200×630 PNG for maximum platform compatibility)

## Notes

- Keep screenshots at 2× density (e.g. 1242×2208 for phone frames) for crispness.
- Real screenshots should be captured on a device/emulator matching the brand theme.
- Do not use stock "AI SaaS" imagery; the product is a password manager, not a
  crypto-trading or enterprise-dashboard product.
