import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CopyButton from "@/components/ui/CopyButton";
import Badge from "@/components/ui/Badge";
import { buildMetadata } from "@/lib/metadata";
import {
  Smartphone,
  RefreshCw,
  ShieldCheck,
  Wrench,
  AlertTriangle,
} from "lucide-react";
import AppleIcon from "@/components/ui/AppleIcon";

export const metadata = buildMetadata({
  title: "Installation Guide",
  description:
    "How to install and update CryptX on Android, verify the APK checksum and signing certificate, and what to do if iOS isn't available yet. Beginner-friendly, step by step.",
  path: "/installation",
});

function Steps({ children }) {
  return <ol className="mt-5 space-y-4 counter-reset-step">{children}</ol>;
}

function Step({ title, children }) {
  return (
    <li className="relative flex gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
        ●
      </span>
      <div>
        <h3 className="text-base font-bold text-ink dark:text-white">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-slatey">{children}</div>
      </div>
    </li>
  );
}

function CodeExample({ label, code }) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-hair bg-[#0b1020] dark:border-ink-muted">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="text-[12px] font-semibold text-slate-300">{label}</span>
        <CopyButton value={code} label="Copy" className="border-white/10 bg-white/5 text-slate-200" />
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed text-emerald-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function InstallationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Installation"
        title="Install CryptX, step by step"
        description="Beginner-friendly instructions for Android and iOS. Always verify the installer from the official download page before you install."
      />

      <div className="cx-container cx-section space-y-16">
        {/* Android install */}
        <section id="android-install" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Smartphone size={20} />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
                  Install on Android
                </h2>
                <p className="text-sm text-slatey">From the official CryptX APK</p>
              </div>
            </div>
            <Steps>
              <Step title="Open the Download page">
                Go to <Link href="/download" className="cx-link font-semibold">cryptx.example/download</Link> on
                your Android device (replace with the official domain).
              </Step>
              <Step title="Download the APK">
                Tap <strong>Download APK</strong>. The file is saved to your device&apos;s Downloads folder.
              </Step>
              <Step title="Allow the source (one time)">
                When Android prompts, allow installation from your browser or file manager. CryptX never
                automates or bypasses this prompt — it is an Android safety check you control.
              </Step>
              <Step title="Review and install">
                Open the downloaded file, read the permission list carefully, then tap{' '}
                <strong>Install</strong>.
              </Step>
              <Step title="Open CryptX">
                Launch the app, create your master password, and set up a recovery option.
              </Step>
            </Steps>
          </Reveal>
        </section>

        {/* Android update */}
        <section id="android-update" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <RefreshCw size={20} />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
                  Update on Android
                </h2>
                <p className="text-sm text-slatey">Keep your vault app current</p>
              </div>
            </div>
            <Steps>
              <Step title="Get the latest APK">
                Download the newest version from the <Link href="/download" className="cx-link font-semibold">Download page</Link>.
              </Step>
              <Step title="Install over the existing app">
                Open the file and install. Your existing vault data is preserved — updating does not
                delete it.
              </Step>
              <Step title="Confirm the version">
                Open CryptX → Settings to confirm the new version number matches the Download page.
              </Step>
            </Steps>
          </Reveal>
        </section>

        {/* Verify */}
        <section id="verify" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success-600 text-white">
                <ShieldCheck size={20} />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
                  Verify the APK
                </h2>
                <p className="text-sm text-slatey">Checksum + signing certificate</p>
              </div>
            </div>
            <p className="mt-4 max-w-3xl text-pretty text-sm leading-relaxed text-slatey">
              Replace <code className="rounded bg-slate-100 px-1 dark:bg-ink-muted">cryptx-1.0.0.apk</code> with
              the exact filename shown on the Download page. Compare the output to the SHA-256 checksum and
              signing fingerprint published there. A checksum shown beside the file is a helpful integrity
              check, but the <strong>signing certificate</strong> is the stronger proof of authenticity.
            </p>

            <h3 className="mt-6 text-sm font-bold text-ink dark:text-white">Windows — PowerShell</h3>
            <CodeExample
              label="PowerShell"
              code={`Get-FileHash -Algorithm SHA256 .\\cryptx-1.0.0.apk`}
            />

            <h3 className="mt-6 text-sm font-bold text-ink dark:text-white">Windows — CertUtil</h3>
            <CodeExample
              label="Command Prompt"
              code={`certutil -hashfile cryptx-1.0.0.apk SHA256`}
            />

            <h3 className="mt-6 text-sm font-bold text-ink dark:text-white">Android</h3>
            <p className="mt-2 text-sm leading-relaxed text-slatey">
              Use a reputable hash tool from your device, or compare the signing certificate shown in your
              system&apos;s app details against the fingerprint on the Download page. If the values differ, do
              not install and report it via the <Link href="/contact" className="cx-link font-semibold">contact page</Link>.
            </p>
          </Reveal>
        </section>

        {/* iOS */}
        <section id="ios-install" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white dark:bg-white dark:text-ink">
                <AppleIcon size={20} />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
                  Install on iOS
                </h2>
                <p className="text-sm text-slatey">Current availability</p>
              </div>
            </div>
            <div className="mt-5 cx-card flex items-start gap-3 border-warn-100 bg-warn-50/60 p-5 dark:border-warn-700/30 dark:bg-warn-700/10">
              <AlertTriangle className="mt-0.5 shrink-0 text-warn-600" size={18} />
              <div>
                <p className="text-sm font-semibold text-ink dark:text-white">Coming soon</p>
                <p className="mt-1 text-sm leading-relaxed text-slatey">
                  A normal iOS app file is not installable by the public through a website link. When an
                  official App Store release or an approved EU web-distribution method is ready, the Download
                  page will link to it directly. We do not show a fake install button.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Troubleshooting */}
        <section id="troubleshooting" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Wrench size={20} />
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
                Troubleshooting
              </h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["“Install blocked” message", "Allow installs from your browser/file manager in Settings → Security, then retry. This is Android’s own protection."],
                ["Checksum mismatch", "Delete the file, re-download only from the official site, and compare again. If it still differs, do not install."],
                ["App won’t open after install", "Confirm the signing certificate matches the Download page; a mismatched signature means the file is not the official build."],
                ["Forgot master password", "Use your encrypted backup and recovery key to restore on a new device. Without them, the vault cannot be decrypted."],
              ].map(([t, b]) => (
                <div key={t} className="cx-card p-5">
                  <h3 className="text-sm font-bold text-ink dark:text-white">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slatey">{b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
