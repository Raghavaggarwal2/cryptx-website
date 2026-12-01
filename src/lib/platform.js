/**
 * Client-side platform detection.
 *
 * IMPORTANT: This is used ONLY to improve the visitor experience (e.g. pre-
 * selecting the Android card). It is NEVER the sole path to a download. The
 * download page always renders explicit Android and iOS options regardless of
 * detection. Geolocation is never used to infer iOS eligibility.
 */

export function detectPlatform() {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent || "";
  const uaLower = ua.toLowerCase();

  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/android/i.test(uaLower)) return "android";
  if (/macintosh|mac os x/i.test(uaLower)) return "desktop";
  if (/windows/i.test(uaLower)) return "desktop";
  if (/linux/i.test(uaLower)) return "desktop";
  return "unknown";
}

export function isLikelyMobile() {
  if (typeof navigator === "undefined") return false;
  return /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent || "");
}
