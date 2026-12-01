import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CopyButton from "@/components/ui/CopyButton";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { SITE, buildMetadata } from "@/lib/metadata";
import { Mail, ShieldCheck, AlertTriangle, Lock, Bug, MessageSquare } from "lucide-react";

export const metadata = buildMetadata({
  title: "Contact & Security Reporting",
  description:
    "Contact CryptX and report security vulnerabilities responsibly. Do not send master passwords, recovery keys, or vault exports.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch — and report issues safely"
        description="General questions and responsible-security disclosure. Please read the guidance below before sending anything."
      />

      <section className="cx-container cx-section space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* General contact */}
          <Reveal>
            <VaultSpotlight className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                      <MessageSquare size={18} strokeWidth={1.5} />
                    </span>
                    <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                      General contact
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">01</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  For general questions about CryptX, reach the project at the address below.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/[0.08] bg-[#fafafa] px-4 py-3 dark:border-white/[0.08] dark:bg-[#09090b]">
                <div className="flex items-center gap-2.5">
                  <Mail size={16} strokeWidth={1.5} className="text-brand-600 dark:text-brand-400" />
                  <a
                    href={`mailto:${SITE.contactEmail}`}
                    className="font-mono text-sm font-medium text-ink dark:text-[#f4f4f5]"
                  >
                    {SITE.contactEmail}
                  </a>
                </div>
                <CopyButton value={SITE.contactEmail} label="Copy" />
              </div>
            </VaultSpotlight>
          </Reveal>

          {/* Security reporting */}
          <Reveal delay={0.05}>
            <VaultSpotlight className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                      <ShieldCheck size={18} strokeWidth={1.5} />
                    </span>
                    <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                      Security reporting
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">02</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  Found a vulnerability? Please disclose it responsibly to the security address. We will
                  acknowledge reports and work with you on a fix.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/[0.08] bg-[#fafafa] px-4 py-3 dark:border-white/[0.08] dark:bg-[#09090b]">
                  <div className="flex items-center gap-2.5">
                    <Bug size={16} strokeWidth={1.5} className="text-success-600 dark:text-success-500" />
                    <a
                      href={`mailto:${SITE.securityEmail}?subject=CryptX%20security%20report`}
                      className="font-mono text-sm font-medium text-ink dark:text-[#f4f4f5]"
                    >
                      {SITE.securityEmail}
                    </a>
                  </div>
                  <CopyButton value={SITE.securityEmail} label="Copy" />
                </div>

                <div className="mt-5 border-t border-ink/[0.08] pt-4 dark:border-white/[0.08]">
                  <ul className="space-y-2 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-brand-600 dark:text-brand-400">01</span>
                      <span>Include the affected version and a clear description.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-brand-600 dark:text-brand-400">02</span>
                      <span>Add minimal steps to reproduce, without exposing real user data.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-brand-600 dark:text-brand-400">03</span>
                      <span>Give us a reasonable time to respond before any public disclosure.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </VaultSpotlight>
          </Reveal>
        </div>

        <Reveal>
          <VaultSpotlight className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-warn-600 dark:bg-[#1a1a1e] dark:text-warn-500">
                <AlertTriangle size={18} strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                  Never send secrets
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                  Do <strong className="font-medium text-ink dark:text-[#f4f4f5]">not</strong> include your
                  master password, recovery key, vault exports, or any real credentials in a report or
                  email. A good report describes the issue; it does not contain the data an attacker would
                  want.
                </p>
              </div>
            </div>
            <span className="hidden shrink-0 items-center gap-2 font-mono text-xs text-[#6b7487] dark:text-[#71717a] sm:inline-flex">
              <Lock size={14} strokeWidth={1.5} /> No vault data collected
            </span>
          </VaultSpotlight>
        </Reveal>
      </section>
    </>
  );
}
