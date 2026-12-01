import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import { buildMetadata } from "@/lib/metadata";
import {
  ShieldCheck,
  Smartphone,
  KeyRound,
  Lock,
  Database,
  Fingerprint,
  Clock,
  ShieldAlert,
  Bug,
  ArrowRight,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "Security",
  description:
    "How CryptX protects your vault: local-first storage, master-password key derivation, authenticated encryption at rest, protected device key storage, biometric unlock, automatic locking, and a responsible disclosure process.",
  path: "/security",
});

const BLOCKS = [
  {
    icon: ShieldCheck,
    title: "Privacy-first philosophy",
    body: "CryptX is built so it has as little as possible to learn about you. There is no account, no email, and no server holding your vault. The less we can see, the less there is to leak.",
  },
  {
    icon: Smartphone,
    title: "Local-first storage",
    body: "Your vault is created and stored on your device. CryptX is designed to work offline; unlocking, generating passwords, and checking password health do not require a network connection.",
  },
  {
    icon: KeyRound,
    title: "Master password & key derivation",
    body: "A key-derivation function turns your master password into the key that encrypts your vault. The key is kept in memory only while the app is unlocked and is never transmitted anywhere — not even to us, because there is no server to send it to.",
  },
  {
    icon: Lock,
    title: "Authenticated encryption at rest",
    body: "Vault data is encrypted with authenticated encryption. That means stored content is both kept confidential and protected against tampering, so modified data is detected rather than silently trusted.",
  },
  {
    icon: Database,
    title: "Encrypted database",
    body: "Your entries live in an encrypted database on the device. Access is gated by your master password and the automatic app lock, so a lost or borrowed phone does not expose your credentials.",
  },
  {
    icon: Fingerprint,
    title: "Biometric authentication",
    body: "Where the platform supports it, CryptX can use the device biometric prompt (fingerprint or face) to unlock the app. Biometrics are handled by the operating system and are not used to encrypt the vault directly — your master password remains the basis for encryption.",
  },
  {
    icon: Clock,
    title: "Automatic locking",
    body: "CryptX locks automatically after a period of inactivity and whenever the app is moved to the background, so your vault closes the moment you look away.",
  },
  {
    icon: ShieldAlert,
    title: "Recovery architecture",
    body: "Because the encryption key is derived from your master password and never leaves the device, CryptX cannot reset that password for you. Recovery is designed to be in your hands: an encrypted backup with a separate recovery key lets you restore your vault on a new device without a cloud account.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Security"
        title="Security you can understand"
        description="No buzzwords, no overclaims. Here is how CryptX is designed to protect your vault, and where the real limits are."
        tone="dark"
      />

      <section className="cx-container cx-section">
        <div className="grid gap-6 md:grid-cols-2">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 0.04}>
              <VaultSpotlight className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                        <b.icon size={18} strokeWidth={1.5} />
                      </span>
                      <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                        {b.title}
                      </h2>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    {b.body}
                  </p>
                </div>
              </VaultSpotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Backup security + limitations */}
      <section className="cx-section border-y border-ink/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#0c0c0f]">
        <div className="cx-container grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <span className="cx-eyebrow">Backup security</span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[42px] dark:text-[#f4f4f5]">
              Your backup, your keys
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-slatey dark:text-[#a1a1aa]">
              Any backup CryptX creates is encrypted before it leaves your device and is controlled by you.
              You decide where it is stored, and restoring it requires your recovery key. CryptX does not
              require that backups be uploaded to any service.
            </p>

            <div className="mt-8 border-t border-ink/[0.08] dark:border-white/[0.08]">
              {[
                { k: "encryption", v: "Encrypted locally before export" },
                { k: "storage", v: "Stored wherever you choose — no mandatory cloud" },
                { k: "recovery", v: "Requires your separate recovery key to restore" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex flex-col justify-between gap-1 border-b border-ink/[0.08] py-3.5 sm:flex-row sm:items-center sm:gap-4 dark:border-white/[0.08]"
                >
                  <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                    {row.k}
                  </span>
                  <span className="text-sm font-medium text-ink dark:text-[#f4f4f5]">
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <VaultSpotlight>
              <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] pb-4 dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                    <ShieldAlert size={18} strokeWidth={1.5} />
                  </span>
                  <h3 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                    Limitations &amp; responsible disclosure
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                  4 notes
                </span>
              </div>

              <div className="divide-y divide-ink/[0.08] dark:divide-white/[0.08]">
                <div className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                    01
                  </span>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    CryptX has <strong className="font-medium text-ink dark:text-[#f4f4f5]">not</strong> yet
                    completed an independent security audit. We will say so explicitly only once one is
                    finished — we will not imply a review that did not happen.
                  </p>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                    02
                  </span>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    No password manager can make your master password for you. If you lose it (and any
                    recovery key), the encrypted data cannot be decrypted — by design.
                  </p>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                    03
                  </span>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    Device compromise, malware, or shoulder-surfing can affect any app. CryptX reduces risk;
                    it does not eliminate the need for basic device hygiene.
                  </p>
                </div>

                <div className="flex items-start gap-4 pt-4">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                    04
                  </span>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    Found a vulnerability? Please report it responsibly via our{" "}
                    <Link href="/contact" className="cx-link font-medium">
                      contact page
                    </Link>
                    . Do not post exploits publicly first.
                  </p>
                </div>
              </div>
            </VaultSpotlight>
          </Reveal>
        </div>
      </section>

      {/* Responsible disclosure CTA */}
      <section className="cx-container cx-section">
        <Reveal>
          <VaultSpotlight className="!p-8 sm:!p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <div>
                <span className="cx-eyebrow">
                  <DecryptedText
                    text="Responsible disclosure · Security contact"
                    animateOn="view"
                    sequential
                    speed={26}
                  />
                </span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[42px] dark:text-[#f4f4f5]">
                  Think you found a flaw?{" "}
                  <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
                    Tell us first.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  Responsible disclosure helps keep every CryptX user safe. We describe exactly what to
                  send — and what never to send — on the contact page.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button href="/contact" size="lg" icon={ShieldCheck} iconRight={ArrowRight}>
                    Report a vulnerability
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-ink/[0.08] bg-[#fafafa] p-5 font-mono text-xs dark:border-white/[0.08] dark:bg-[#09090b]">
                <div className="flex items-center gap-2 border-b border-ink/[0.08] pb-3 text-[#6b7487] dark:border-white/[0.08] dark:text-[#71717a]">
                  <Bug size={14} strokeWidth={1.5} />
                  <span>disclosure.policy</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#6b7487] dark:text-[#71717a]">scope</span>
                    <span className="text-right text-ink dark:text-[#f4f4f5]">
                      android apk · vault crypto · web
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#6b7487] dark:text-[#71717a]">include</span>
                    <span className="text-right text-ink dark:text-[#f4f4f5]">
                      repro steps · app version
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#6b7487] dark:text-[#71717a]">never_send</span>
                    <span className="text-right text-warn-600 dark:text-warn-500">
                      master passwords · recovery keys
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </VaultSpotlight>
        </Reveal>
      </section>
    </>
  );
}
