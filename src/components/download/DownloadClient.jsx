"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  Smartphone,
  ShieldCheck,
  AlertTriangle,
  Info,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import AppleIcon from "@/components/ui/AppleIcon";
import CopyButton from "@/components/ui/CopyButton";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import {
  validateAndroidRelease,
  validateIosConfig,
  formatFileSize,
  formatReleaseDate,
} from "@/lib/releaseMeta";
import { detectPlatform } from "@/lib/platform";

function CodeBlock({ label, value, copyLabel }) {
  if (!value) return null;
  return (
    <div className="rounded-xl border border-ink/[0.08] bg-[#09090b] p-3.5 dark:border-white/[0.08]">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#a1a1aa]">{label}</span>
        <CopyButton
          value={value}
          label={copyLabel || "Copy"}
          className="border-white/10 bg-white/5 text-[#f4f4f5] hover:bg-white/10"
        />
      </div>
      <p className="break-all font-mono text-xs leading-relaxed text-[#4cc38a]">{value}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-4 border-b border-ink/[0.08] py-2.5 last:border-0 dark:border-white/[0.08]">
      <span className="text-sm text-slatey dark:text-[#a1a1aa]">{label}</span>
      <span className="text-right font-mono text-xs font-medium tabular-nums text-ink dark:text-[#f4f4f5]">
        {value}
      </span>
    </div>
  );
}

export default function DownloadClient({ initialAndroid, initialIos }) {
  const [android, setAndroid] = useState(initialAndroid || null);
  const [ios, setIos] = useState(initialIos || null);
  const [status, setStatus] = useState(initialAndroid || initialIos ? "ready" : "loading");
  const [detected, setDetected] = useState(null);

  useEffect(() => {
    setDetected(detectPlatform());
  }, []);

  useEffect(() => {
    if (status !== "loading") return;
    let cancelled = false;
    (async () => {
      try {
        const [aRes, iRes] = await Promise.all([
          fetch("/releases/android/stable.json", { cache: "no-store" }),
          fetch("/releases/ios/config.json", { cache: "no-store" }),
        ]);
        const a = aRes.ok ? await aRes.json() : null;
        const i = iRes.ok ? await iRes.json() : null;
        if (cancelled) return;
        setAndroid(a);
        setIos(i);
        setStatus("ready");
      } catch {
        if (cancelled) return;
        setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [status]);

  if (status === "loading") {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="cx-card h-72 bg-[#eceff4] dark:bg-[#111114]" />
        <div className="cx-card h-72 bg-[#eceff4] dark:bg-[#111114]" />
      </div>
    );
  }

  if (status === "error") {
    return (
      <VaultSpotlight className="flex flex-col items-center gap-4 py-12 text-center">
        <AlertTriangle className="text-warn-500" size={20} strokeWidth={1.5} />
        <p className="text-sm text-slatey dark:text-[#a1a1aa]">
          We couldn&apos;t load the release information.
        </p>
        <button
          type="button"
          onClick={() => setStatus("loading")}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white dark:bg-[#f4f4f5] dark:text-[#09090b]"
        >
          <RefreshCw size={15} strokeWidth={1.5} /> Try again
        </button>
      </VaultSpotlight>
    );
  }

  const av = validateAndroidRelease(android);
  const iv = validateIosConfig(ios);

  const detectedHint =
    detected === "android"
      ? "Detected Android — the Android APK download is ready below."
      : detected === "ios"
        ? "Detected iOS — see the iOS availability status below."
        : null;

  return (
    <div className="space-y-6">
      {detectedHint ? (
        <div className="flex items-center gap-2.5 rounded-xl border border-ink/[0.08] bg-white px-4 py-3 font-mono text-xs text-slatey dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#a1a1aa]">
          <Info size={15} strokeWidth={1.5} className="shrink-0 text-brand-600 dark:text-brand-400" />
          <span>{detectedHint}</span>
        </div>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-2">
        {/* ---------- Android ---------- */}
        <VaultSpotlight className="!p-0">
          <div className="flex items-center justify-between border-b border-ink/[0.08] px-6 py-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                <Smartphone size={18} strokeWidth={1.5} />
              </span>
              <div>
                <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                  CryptX for Android
                </h2>
                <p className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                  Official signed APK
                </p>
              </div>
            </div>
            <span
              className={`font-mono text-xs ${
                av.available
                  ? "text-success-600 dark:text-success-500"
                  : "text-warn-600 dark:text-warn-500"
              }`}
            >
              {av.available ? "available" : "coming soon"}
            </span>
          </div>

          <div className="p-6">
            {av.available ? (
              <>
                <DetailRow label="Version" value={android.version} />
                <DetailRow label="Channel" value={android.channel} />
                <DetailRow label="Release date" value={formatReleaseDate(android.releaseDate)} />
                <DetailRow label="Minimum Android" value={android.minimumAndroidVersion} />
                <DetailRow label="File" value={android.fileName} />
                <DetailRow label="Size" value={formatFileSize(android.fileSizeBytes)} />

                <a
                  href={android.downloadUrl}
                  download={android.fileName}
                  rel="noopener"
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-600 px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-700 active:scale-[0.98] dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
                >
                  <Download size={16} strokeWidth={1.5} /> Download APK
                </a>

                <div className="mt-6 space-y-3">
                  <CodeBlock label="SHA-256 checksum" value={android.sha256} copyLabel="Copy hash" />
                  <CodeBlock
                    label="Signing certificate (SHA-256)"
                    value={android.signingCertificateSha256}
                    copyLabel="Copy fingerprint"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm">
                  <Link href="/installation" className="cx-link font-medium">
                    Installation guide →
                  </Link>
                  {android.releaseNotes ? (
                    <Link href={android.releaseNotes} className="cx-link font-medium">
                      Release notes →
                    </Link>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-start gap-4 py-4">
                <p className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                  Android download not available yet
                </p>
                <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  The official, signed CryptX APK hasn&apos;t been published yet. When it is, this
                  card will automatically display the version, file size, SHA-256 checksum, and signing
                  certificate fingerprint.
                </p>
                <Link
                  href="/installation"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink/[0.12] px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:border-white/[0.12] dark:text-[#f4f4f5] dark:hover:bg-[#1a1a1e]"
                >
                  Read the installation guide
                </Link>
              </div>
            )}
          </div>
        </VaultSpotlight>

        {/* ---------- Right column: iOS + Verification ---------- */}
        <div className="space-y-6">
          <VaultSpotlight className="!p-0">
            <div className="flex items-center justify-between border-b border-ink/[0.08] px-6 py-4 dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-ink dark:bg-[#1a1a1e] dark:text-[#f4f4f5]">
                  <AppleIcon size={18} />
                </span>
                <div>
                  <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                    CryptX for iOS
                  </h2>
                  <p className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                    App Store / EU web distribution
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-xs ${
                  iv.status === "app_store" || iv.status === "eu_web"
                    ? "text-success-600 dark:text-success-500"
                    : "text-warn-600 dark:text-warn-500"
                }`}
              >
                {iv.status === "app_store"
                  ? "app store"
                  : iv.status === "eu_web"
                    ? "eu web"
                    : "coming soon"}
              </span>
            </div>

            <div className="p-6">
              {iv.status === "app_store" ? (
                <>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    CryptX is available on the App Store. Tap below to open the official product page.
                  </p>
                  <a
                    href={ios.distribution.app_store.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-600 px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-700 active:scale-[0.98] dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
                  >
                    <AppleIcon size={17} /> Download on the App Store
                  </a>
                </>
              ) : iv.status === "eu_web" ? (
                <>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    Approved EU web distribution is configured. Use Apple&apos;s required installation
                    flow to install CryptX on your device.
                  </p>
                  <a
                    href={ios.distribution.eu_web.installUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-600 px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-700 active:scale-[0.98] dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
                  >
                    <AppleIcon size={17} /> Install via Apple (EU)
                  </a>
                </>
              ) : (
                <div className="flex flex-col items-start gap-4 py-2">
                  <p className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                    iOS version coming soon
                  </p>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    CryptX for iPhone isn&apos;t available to install yet. We don&apos;t show a fake
                    install button — when an official App Store release or approved EU web distribution
                    is ready, this page will link to it directly.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink/[0.12] px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:border-white/[0.12] dark:text-[#f4f4f5] dark:hover:bg-[#1a1a1e]"
                  >
                    Get notified / contact us
                  </Link>
                </div>
              )}
            </div>
          </VaultSpotlight>

          {/* Verification card stacked under iOS to balance columns */}
          <VaultSpotlight>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-brand-600 dark:bg-[#1a1a1e] dark:text-brand-400">
                <ShieldCheck size={18} strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                  Verify before installing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  Only download CryptX from this official website. Compare the file&apos;s SHA-256
                  checksum and signing certificate against the values on the left before installing.
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-ink/[0.08] pt-4 dark:border-white/[0.08]">
              <ul className="space-y-2 text-sm text-slatey dark:text-[#a1a1aa]">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-600 dark:text-brand-400">01</span>
                  <span>Confirm the downloaded filename and byte size match.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-600 dark:text-brand-400">02</span>
                  <span>Verify the SHA-256 hash matches the published checksum.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-600 dark:text-brand-400">03</span>
                  <span>Check the signing certificate fingerprint in your installer.</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/installation#verify"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink/[0.12] px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:border-white/[0.12] dark:text-[#f4f4f5] dark:hover:bg-[#1a1a1e]"
              >
                Verification commands <ExternalLink size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </VaultSpotlight>
        </div>
      </div>
    </div>
  );
}
