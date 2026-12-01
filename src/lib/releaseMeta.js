/**
 * Pure release-metadata helpers — safe to import in both server and client
 * bundles (no Node `fs` import here). The server-only file-reading helpers
 * live in `lib/release.js`, which re-exports these.
 */

export const SHA256_RE = /^[0-9a-fA-F]{64}$/;

export const ANDROID_RELEASE_RELATIVE_PATH = "public/releases/android/stable.json";
export const IOS_CONFIG_RELATIVE_PATH = "public/releases/ios/config.json";

const REQUIRED_ANDROID_FIELDS = [
  "platform",
  "channel",
  "version",
  "versionCode",
  "releaseDate",
  "minimumAndroidVersion",
  "fileName",
  "downloadUrl",
  "fileSizeBytes",
  "sha256",
  "signingCertificateSha256",
  "status",
];

/**
 * Returns { valid, available, errors, warnings }. When `available` is false,
 * only structure is checked and a warning is added. When true, real values are
 * strictly required so the site never shows a fabricated/placeholder release.
 */
export function validateAndroidRelease(data) {
  const errors = [];
  const warnings = [];

  if (!data || typeof data !== "object") {
    return {
      valid: false,
      available: false,
      errors: ["Release metadata is missing or not an object."],
      warnings,
    };
  }

  for (const key of REQUIRED_ANDROID_FIELDS) {
    const value = data[key];
    if (value === undefined || value === null || value === "") {
      errors.push(`Missing required field: "${key}"`);
    }
  }

  if (data.platform && data.platform !== "android") {
    errors.push(`Field "platform" must be "android" (got "${data.platform}").`);
  }

  if (data.available === true) {
    if (!SHA256_RE.test(data.sha256 || "")) {
      errors.push('Field "sha256" must be a 64-character hex string when available.');
    }
    if (!SHA256_RE.test(data.signingCertificateSha256 || "")) {
      errors.push(
        'Field "signingCertificateSha256" must be a 64-character hex string when available.'
      );
    }
    if (!(Number(data.fileSizeBytes) > 0)) {
      errors.push('Field "fileSizeBytes" must be greater than 0 when available.');
    }
    if (/REPLACE_WITH_/.test(JSON.stringify(data))) {
      errors.push("Placeholder values (REPLACE_WITH_*) must be replaced before publishing.");
    }
    if (/example\.com/i.test(data.downloadUrl || "")) {
      errors.push('Field "downloadUrl" must be a real official URL, not example.com.');
    }
  } else {
    warnings.push(
      "Release is not available (available=false). The download UI will show a safe 'not available yet' state."
    );
  }

  return {
    valid: errors.length === 0,
    available: Boolean(data.available),
    errors,
    warnings,
  };
}

/** Validate the iOS distribution config. */
export function validateIosConfig(data) {
  const errors = [];
  const warnings = [];
  if (!data || typeof data !== "object") {
    return { valid: false, status: "unknown", errors: ["iOS config missing."], warnings };
  }
  const allowed = ["app_store", "eu_web", "coming_soon"];
  if (!allowed.includes(data.status)) {
    errors.push(`iOS status must be one of ${allowed.join(", ")}.`);
  }
  if (data.status === "app_store" && !data?.distribution?.app_store?.appStoreUrl) {
    errors.push("app_store status requires distribution.app_store.appStoreUrl.");
  }
  if (data.status === "eu_web" && !data?.distribution?.eu_web?.installUrl) {
    errors.push("eu_web status requires distribution.eu_web.installUrl.");
  }
  if (data.status === "coming_soon") {
    warnings.push("iOS shows an honest 'coming soon' notice.");
  }
  return { valid: errors.length === 0, status: data.status, errors, warnings };
}

/** Human-readable file size from bytes. Returns null when unknown. */
export function formatFileSize(bytes) {
  const n = Number(bytes);
  if (!n || n <= 0) return null;
  const mb = n / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = n / 1024;
  return `${Math.round(kb)} KB`;
}

/** Format an ISO date (YYYY-MM-DD) for display. Returns null if unknown. */
export function formatReleaseDate(iso) {
  if (!iso || /REPLACE_WITH_/.test(iso)) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
