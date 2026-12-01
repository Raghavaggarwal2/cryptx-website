import fs from "fs";
import path from "path";
import {
  SHA256_RE,
  ANDROID_RELEASE_RELATIVE_PATH,
  IOS_CONFIG_RELATIVE_PATH,
  validateAndroidRelease,
  validateIosConfig,
  formatFileSize,
  formatReleaseDate,
} from "./releaseMeta";

// Re-export the pure helpers so server code can import everything from here.
export {
  SHA256_RE,
  ANDROID_RELEASE_RELATIVE_PATH,
  IOS_CONFIG_RELATIVE_PATH,
  validateAndroidRelease,
  validateIosConfig,
  formatFileSize,
  formatReleaseDate,
};

/** Read Android release metadata from disk (server-side only). */
export function readAndroidRelease() {
  try {
    const filePath = path.join(process.cwd(), ANDROID_RELEASE_RELATIVE_PATH);
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Read iOS config from disk (server-side only). */
export function readIosConfig() {
  try {
    const filePath = path.join(process.cwd(), IOS_CONFIG_RELATIVE_PATH);
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
