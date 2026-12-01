"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  Smartphone,
  ShieldCheck,
  FileCheck,
  Fingerprint,
  AlertTriangle,
  Info,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import AppleIcon from "@/components/ui/AppleIcon";
import Badge from "@/components/ui/Badge";
import CopyButton from "@/components/ui/CopyButton";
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
    <div className="rounded-xl border border-hair bg-[#0b1020] p-3 dark:border-ink-muted">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          {label}
        </span>
        <CopyButton value={value} label={copyLabel || "Copy"} className="border-white/10 bg-white/5 text-slate-200" />
      </div>
      <p className="break-all font-mono text-[12px] leading-relaxed text-emerald-300">{value}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-4 border-b border-hair py-2.5 last:border-0 dark:border-ink-muted">
      <span className="text-sm text-slatey">{label}</span>
      <span className="text-right text-sm font-semibold text-ink dark:text-white">{value}</span>
    </div>
  );
}

export default function DownloadClient({ initialAndroid, initialIos }) {
  const [android, setAndroid] = useState(initialAndroid || null);
  const [ios, setIos] = useState(initialIos || null);
  const [status, setStatus] = useState(initialAndroid || initialIos ? "ready" : "loading");
  const [error, setError] = useState(null);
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
      } catch (e) {
        if (cancelled) return;
        setError(e?.message || "Failed to load release metadata.");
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
        <div className="cx-card h-72 animate-pulse bg-slate-50 dark:bg-ink-soft" />
        <div className="cx-card h-72 animate-pulse bg-slate-50 dark:bg-ink-soft" />
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="cx-card flex flex-col items-center gap-4 p-10 text-center">
        <AlertTriangle className="text-warn-500" />
        <p className="text-slatey">We couldn&apos;t load the release information.</p>
        <button
          type="button"
          onClick={() => setStatus("loading")}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
        >
          <RefreshCw size={15} /> Try again
        </button>
      </div>
    );
  }

  const av = validateAndroidRelease(android);
  const iv = validateIosConfig(ios);

  const detectedHint =
    detected === "android"
      ? "You appear to be on Android — the Android option is first below, but iOS info is shown too."
      : detected === "ios"
        ? "You appear to be on iOS — see the iOS status below. The Android option is also available."
        : null;

  return (
    <div className="space-y-8">
      {detectedHint ? (
        <p className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-800 dark:border-ink-muted dark:bg-ink-soft dark:text-brand-200">
          <Info size={16} className="shrink-0" /> {detectedHint}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ---------- Android ---------- */}
        <div className="cx-card overflow-hidden p-0">
          <div className="flex items-center justify-between border-b border-hair bg-brand-50/60 px-6 py-4 dark:border-ink-muted dark:bg-ink-soft/60">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Smartphone size={20} />
              </span>
              <div>
                <h2 className="text-base font-bold text-ink dark:text-white">CryptX for Android</h2>
                <p className="text-xs text-slatey">Official signed APK</p>
              </div>
            </div>
            {av.available ? (
              <Badge tone="success">
                <FileCheck size={12} /> Available
              </Badge>
            ) : (
              <Badge tone="warn">
                <AlertTriangle size={12} /> Not available yet
              </Badge>
            )}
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
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
                >
                  <Download size={18} /> Download APK
                </a>

                <div className="mt-6 space-y-3">
                  <CodeBlock label="SHA-256 checksum" value={android.sha256} copyLabel="Copy hash" />
                  <CodeBlock
                    label="Signing certificate (SHA-256)"
                    value={android.signingCertificateSha256}
                    copyLabel="Copy fingerprint"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-3 text-sm">
                  <Link href="/installation" className="cx-link font-semibold">
                    Installation guide →
                  </Link>
                  {android.releaseNotes ? (
                    <Link href={android.releaseNotes} className="cx-link font-semibold">
                      Release notes →
                    </Link>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warn-50 text-warn-600 dark:bg-warn-700/15 dark:text-warn-500">
                  <AlertTriangle size={24} />
                </span>
                <div>
                  <p className="text-base font-bold text-ink dark:text-white">
                    Android download not available yet
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slatey">
                    The official, signed CryptX APK hasn&apos;t been published yet. When it is, this page
                    will automatically show the verified version, file size, SHA-256 checksum, and signing
                    certificate fingerprint — no website edits required.
                  </p>
                </div>
                <Link
                  href="/installation"
                  className="inline-flex items-center gap-2 rounded-full border border-hair px-5 py-2.5 text-sm font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700 dark:border-ink-muted dark:text-slate-200"
                >
                  Read the installation guide
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ---------- iOS ---------- */}
        <div className="cx-card overflow-hidden p-0">
          <div className="flex items-center justify-between border-b border-hair bg-brand-50/60 px-6 py-4 dark:border-ink-muted dark:bg-ink-soft/60">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white dark:bg-white dark:text-ink">
                <AppleIcon size={20} />
              </span>
              <div>
                <h2 className="text-base font-bold text-ink dark:text-white">CryptX for iOS</h2>
                <p className="text-xs text-slatey">App Store / EU web distribution</p>
              </div>
            </div>
            {iv.status === "app_store" ? (
              <Badge tone="success">
                <FileCheck size={12} /> App Store
              </Badge>
            ) : iv.status === "eu_web" ? (
              <Badge tone="success">
                <FileCheck size={12} /> EU web
              </Badge>
            ) : (
              <Badge tone="warn">
                <AlertTriangle size={12} /> Coming soon
              </Badge>
            )}
          </div>

          <div className="p-6">
            {iv.status === "app_store" ? (
              <>
                <p className="text-sm leading-relaxed text-slatey">
                  CryptX is available on the App Store. Tap below to open the official product page.
                </p>
                <a
                  href={ios.distribution.app_store.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                >
                  <AppleIcon size={18} /> Download on the App Store
                </a>
              </>
            ) : iv.status === "eu_web" ? (
              <>
                <p className="text-sm leading-relaxed text-slatey">
                  Approved EU web distribution is configured. Use Apple&apos;s required installation flow to
                  install CryptX on your device.
                </p>
                <a
                  href={ios.distribution.eu_web.installUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                >
                  <AppleIcon size={18} /> Install via Apple (EU)
                </a>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warn-50 text-warn-600 dark:bg-warn-700/15 dark:text-warn-500">
                  <AppleIcon size={24} />
                </span>
                <div>
                  <p className="text-base font-bold text-ink dark:text-white">
                    iOS version coming soon
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slatey">
                    CryptX for iPhone isn&apos;t available to install yet. We won&apos;t show a fake install
                    button — when an official App Store release or approved EU web distribution is ready,
                    this page will link to it directly.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-hair px-5 py-2.5 text-sm font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700 dark:border-ink-muted dark:text-slate-200"
                >
                  Get notified / contact us
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Verification callout */}
      <div className="cx-card flex flex-col items-start gap-4 border-brand-200 bg-brand-50/50 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-ink-muted dark:bg-ink-soft/50">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 shrink-0 text-brand-600" size={20} />
          <div>
            <p className="text-sm font-bold text-ink dark:text-white">
              Only download CryptX from this official website
            </p>
            <p className="mt-1 text-sm text-slatey">
              Verify the release checksum and signing certificate before installing. A checksum shown
              beside a file is a helpful check, but the signing certificate is the stronger proof of
              authenticity.
            </p>
          </div>
        </div>
        <Link
          href="/installation#verify"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          How to verify <ExternalLink size={14} />
        </Link>
      </div>
    </div>
  );
}
