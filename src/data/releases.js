/**
 * Release history for the CryptX app.
 *
 * With no genuine production release published yet, the list is honest: it
 * documents the planned 1.0.0 and clearly marks it as not-yet-published.
 * Once a real, signed release exists, append entries here AND publish the
 * matching `public/releases/android/stable.json` (available=true).
 */

export const RELEASES = [
  {
    version: "1.0.0",
    releaseDate: null, // set when the signed release is published
    channel: "stable",
    status: "planned", // "planned" | "beta" | "stable"
    minimumOs: "Android 8.0+",
    summary:
      "First public release of CryptX: local-first encrypted vault, master password protection, biometric unlock, generator, password health, secure notes, categories, search, and encrypted backup.",
    features: [
      "Encrypted on-device password vault",
      "Master password protection (key derivation)",
      "Biometric unlock via platform prompt",
      "Password generator (passwords & passphrases)",
      "Password health scoring",
      "Secure notes",
      "Categories and fast search",
      "Automatic app lock",
      "Encrypted, user-controlled backup",
    ],
    improvements: ["First public build."],
    fixes: [],
    security: ["Local-first architecture; no account or cloud required."],
  },
];

export function getReleases() {
  return RELEASES;
}
