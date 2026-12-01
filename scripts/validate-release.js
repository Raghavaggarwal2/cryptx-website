#!/usr/bin/env node
/**
 * Validate CryptX release metadata.
 *
 * Checks:
 *  - public/releases/android/stable.json (required fields +, when available=true,
 *    strict checks so the site never shows a fabricated/placeholder release)
 *  - public/releases/ios/config.json (status is one of the allowed states)
 *
 * Optional: `node scripts/validate-release.js --verify-apk path/to/app.apk`
 * compares the APK's SHA-256 against metadata.sha256 (only when available=true).
 *
 * Exit code 0 = valid, 1 = errors found.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = process.cwd();
const androidPath = path.join(root, "public/releases/android/stable.json");
const iosPath = path.join(root, "public/releases/ios/config.json");

const SHA256_RE = /^[0-9a-fA-F]{64}$/;
const REQUIRED_ANDROID = [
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

function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return null;
  }
}

function validateAndroid(d) {
  const errors = [];
  const warnings = [];
  if (!d || typeof d !== "object") {
    return { valid: false, errors: ["Android metadata is missing or invalid."], warnings };
  }
  for (const k of REQUIRED_ANDROID) {
    if (d[k] === undefined || d[k] === null || d[k] === "") {
      errors.push(`Missing required field: "${k}"`);
    }
  }
  if (d.platform && d.platform !== "android") {
    errors.push(`Field "platform" must be "android" (got "${d.platform}").`);
  }

  if (d.available === true) {
    if (!SHA256_RE.test(d.sha256 || "")) {
      errors.push('Field "sha256" must be a 64-character hex string when available.');
    }
    if (!SHA256_RE.test(d.signingCertificateSha256 || "")) {
      errors.push('Field "signingCertificateSha256" must be 64-char hex when available.');
    }
    if (!(Number(d.fileSizeBytes) > 0)) {
      errors.push('Field "fileSizeBytes" must be greater than 0 when available.');
    }
    if (/REPLACE_WITH_/.test(JSON.stringify(d))) {
      errors.push("Placeholder values (REPLACE_WITH_*) must be replaced before publishing.");
    }
    if (/example\.com/i.test(d.downloadUrl || "")) {
      errors.push('Field "downloadUrl" must be a real official URL, not example.com.');
    }
  } else {
    warnings.push(
      "Android release not available (available=false). Site shows a safe 'not available yet' state."
    );
  }
  return { valid: errors.length === 0, errors, warnings };
}

function validateIos(d) {
  const errors = [];
  const warnings = [];
  if (!d || typeof d !== "object") {
    return { valid: false, errors: ["iOS config is missing or invalid."], warnings };
  }
  const allowed = ["app_store", "eu_web", "coming_soon"];
  if (!allowed.includes(d.status)) {
    errors.push(`iOS status must be one of ${allowed.join(", ")}.`);
  }
  if (d.status === "app_store" && !d?.distribution?.app_store?.appStoreUrl) {
    errors.push("app_store status requires distribution.app_store.appStoreUrl.");
  }
  if (d.status === "eu_web" && !d?.distribution?.eu_web?.installUrl) {
    errors.push("eu_web status requires distribution.eu_web.installUrl.");
  }
  if (d.status === "coming_soon") {
    warnings.push("iOS shows an honest 'coming soon' notice.");
  }
  return { valid: errors.length === 0, errors, warnings };
}

function sha256File(p) {
  const h = crypto.createHash("sha256");
  h.update(fs.readFileSync(p));
  return h.digest("hex");
}

let ok = true;

function report(name, res) {
  console.log(`\n${name}`);
  res.warnings.forEach((w) => console.log(`  ⚠️  ${w}`));
  res.errors.forEach((e) => console.log(`  ❌ ${e}`));
  if (res.errors.length === 0) {
    console.log(`  ✅ ${name} valid`);
  } else {
    ok = false;
  }
}

const android = readJson(androidPath);
const ios = readJson(iosPath);

if (!android) {
  console.error(`❌ Cannot read Android metadata at ${androidPath}`);
  ok = false;
} else {
  report("Android release", validateAndroid(android));
}

if (!ios) {
  console.error(`❌ Cannot read iOS config at ${iosPath}`);
  ok = false;
} else {
  report("iOS config", validateIos(ios));
}

// Optional APK checksum verification.
const apkIdx = process.argv.indexOf("--verify-apk");
if (apkIdx !== -1) {
  if (!android || android.available !== true) {
    console.error("❌ --verify-apk requires android metadata with available=true.");
    ok = false;
  } else {
    const apk = process.argv[apkIdx + 1];
    if (apk && fs.existsSync(apk)) {
      const sum = sha256File(apk);
      console.log(`\nAPK checksum: ${sum}`);
      if (sum === android.sha256) {
        console.log("  ✅ matches metadata.sha256");
      } else {
        console.log("  ❌ DOES NOT match metadata.sha256");
        ok = false;
      }
    } else {
      console.error(`❌ APK path not found: ${apk}`);
      ok = false;
    }
  }
}

console.log("");
process.exit(ok ? 0 : 1);
