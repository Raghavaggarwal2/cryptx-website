import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CopyButton from "@/components/ui/CopyButton";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import AppleIcon from "@/components/ui/AppleIcon";
import { buildMetadata } from "@/lib/metadata";
import {
  Smartphone,
  RefreshCw,
  ShieldCheck,
  Wrench,
  AlertTriangle,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "Installation Guide",
  description:
    "How to install and update CryptX on Android, verify the APK checksum and signing certificate, and what to do if iOS isn't available yet. Beginner-friendly, step by step.",
  path: "/installation",
});

function StepRow({ num, title, children }) {
  return (
    <li className="grid gap-3 border-b border-ink/[0.08] py-4 sm:grid-cols-[40px_1fr] dark:border-white/[0.08]">
      <span className="font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
        {num}
      </span>
      <div>
        <h3 className="text-sm font-medium text-ink dark:text-[#f4f4f5]">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
          {children}
        </div>
      </div>
    </li>
  );
}

function CodeExample({ label, code }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/[0.08] bg-[#09090b] dark:border-white/[0.08]">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
        <span className="font-mono text-xs text-[#a1a1aa]">{label}</span>
        <CopyButton
          value={code}
          label="Copy"
          className="border-white/10 bg-white/5 text-[#f4f4f5] hover:bg-white/10"
        />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-[#4cc38a]">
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

      <div className="cx-container cx-section space-y-12">
        {/* Android install & update side by side */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <section id="android-install" className="scroll-mt-24">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <Smartphone size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-[#f4f4f5]">
                    Install on Android
                  </h2>
                  <p className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                    From the official CryptX APK
                  </p>
                </div>
              </div>

              <ol className="mt-6 border-t border-ink/[0.08] dark:border-white/[0.08]">
                <StepRow num="01" title="Open the Download page">
                  Go to{" "}
                  <Link href="/download" className="cx-link font-medium">
                    /download
                  </Link>{" "}
                  on your Android device.
                </StepRow>
                <StepRow num="02" title="Download the APK">
                  Tap <strong className="font-medium text-ink dark:text-[#f4f4f5]">Download APK</strong>.
                  The file is saved to your device&apos;s Downloads folder.
                </StepRow>
                <StepRow num="03" title="Allow the source (one time)">
                  When Android prompts, allow installation from your browser or file manager. CryptX
                  never automates or bypasses this prompt — it is an Android safety check you control.
                </StepRow>
                <StepRow num="04" title="Review and install">
                  Open the downloaded file, read the permission list carefully, then tap{" "}
                  <strong className="font-medium text-ink dark:text-[#f4f4f5]">Install</strong>.
                </StepRow>
                <StepRow num="05" title="Open CryptX">
                  Launch the app, create your master password, and set up a recovery option.
                </StepRow>
              </ol>
            </Reveal>
          </section>

          <section id="android-update" className="scroll-mt-24">
            <Reveal delay={0.05}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <RefreshCw size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-[#f4f4f5]">
                    Update on Android
                  </h2>
                  <p className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                    Keep your vault app current
                  </p>
                </div>
              </div>

              <ol className="mt-6 border-t border-ink/[0.08] dark:border-white/[0.08]">
                <StepRow num="01" title="Get the latest APK">
                  Download the newest version from the{" "}
                  <Link href="/download" className="cx-link font-medium">
                    Download page
                  </Link>
                  .
                </StepRow>
                <StepRow num="02" title="Install over the existing app">
                  Open the file and install. Your existing vault data is preserved — updating does not
                  delete it.
                </StepRow>
                <StepRow num="03" title="Confirm the version">
                  Open CryptX → Settings to confirm the new version number matches the Download page.
                </StepRow>
              </ol>
            </Reveal>
          </section>
        </div>

        {/* Verify */}
        <section id="verify" className="scroll-mt-24">
          <Reveal>
            <VaultSpotlight className="!p-6 sm:!p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.08] pb-5 dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-success-600 dark:bg-[#1a1a1e] dark:text-success-500">
                    <ShieldCheck size={18} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-ink dark:text-[#f4f4f5]">
                      Verify the APK
                    </h2>
                    <p className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                      Checksum + signing certificate
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                  SHA-256
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-pretty text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                Replace{" "}
                <code className="rounded bg-[#eceff4] px-1.5 py-0.5 font-mono text-xs text-ink dark:bg-[#1a1a1e] dark:text-[#f4f4f5]">
                  app-release.apk
                </code>{" "}
                with the exact filename shown on the Download page. Compare the output to the SHA-256
                checksum and signing fingerprint published there. If the values differ, do not install
                and report it via the{" "}
                <Link href="/contact" className="cx-link font-medium">
                  contact page
                </Link>
                .
              </p>

              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <CodeExample
                  label="Windows — PowerShell"
                  code={`Get-FileHash -Algorithm SHA256 .\\app-release.apk`}
                />
                <CodeExample
                  label="Windows — CertUtil"
                  code={`certutil -hashfile app-release.apk SHA256`}
                />
              </div>
            </VaultSpotlight>
          </Reveal>
        </section>

        {/* iOS */}
        <section id="ios-install" className="scroll-mt-24">
          <Reveal>
            <VaultSpotlight className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-ink dark:bg-[#1a1a1e] dark:text-[#f4f4f5]">
                  <AppleIcon size={18} />
                </span>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                      Install on iOS
                    </h2>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-warn-600 dark:text-warn-500">
                      <AlertTriangle size={13} strokeWidth={1.5} /> Coming soon
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    A normal iOS app file is not installable by the public through a website link. When
                    an official App Store release or an approved EU web-distribution method is ready, the
                    Download page will link to it directly. We do not show a fake install button.
                  </p>
                </div>
              </div>
            </VaultSpotlight>
          </Reveal>
        </section>

        {/* Troubleshooting */}
        <section id="troubleshooting" className="scroll-mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                <Wrench size={18} strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-[#f4f4f5]">
                Troubleshooting
              </h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {[
                [
                  "“Install blocked” message",
                  "Allow installs from your browser or file manager in Settings → Security, then retry. This is Android’s own protection.",
                ],
                [
                  "Checksum mismatch",
                  "Delete the file, re-download only from the official site, and compare again. If it still differs, do not install.",
                ],
                [
                  "App won’t open after install",
                  "Confirm the signing certificate matches the Download page; a mismatched signature means the file is not the official build.",
                ],
                [
                  "Forgot master password",
                  "Use your encrypted backup and recovery key to restore on a new device. Without them, the vault cannot be decrypted.",
                ],
              ].map(([t, b], idx) => (
                <VaultSpotlight key={t}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-ink dark:text-[#f4f4f5]">{t}</h3>
                    <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">{b}</p>
                </VaultSpotlight>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
