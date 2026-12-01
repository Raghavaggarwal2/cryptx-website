import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import CopyButton from "@/components/ui/CopyButton";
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

      <div className="cx-container cx-section grid gap-8 lg:grid-cols-2">
        {/* General contact */}
        <Reveal>
          <div className="cx-card h-full p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-ink-muted dark:text-brand-300">
                <MessageSquare size={20} />
              </span>
              <h2 className="text-lg font-bold text-ink dark:text-white">General contact</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slatey">
              For general questions about CryptX, reach the project at the address below. (This is a placeholder
              to be configured by the owner — it is not a live inbox.)
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-hair bg-slate-50 px-4 py-3 dark:border-ink-muted dark:bg-ink-soft">
              <Mail size={16} className="text-brand-600" />
              <a href={`mailto:${SITE.contactEmail}`} className="text-sm font-semibold text-ink dark:text-white">
                {SITE.contactEmail}
              </a>
              <CopyButton value={SITE.contactEmail} label="Copy" />
            </div>
          </div>
        </Reveal>

        {/* Security reporting */}
        <Reveal delay={0.08}>
          <div className="cx-card h-full border-success-100 bg-success-50/50 p-6 dark:border-success-700/30 dark:bg-success-700/10">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success-600 text-white">
                <ShieldCheck size={20} />
              </span>
              <h2 className="text-lg font-bold text-ink dark:text-white">Security reporting</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slatey">
              Found a vulnerability? Please disclose it responsibly to the security address. We will acknowledge
              reports and work with you on a fix.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-success-200 bg-white px-4 py-3 dark:border-success-700/30 dark:bg-ink-soft">
              <Bug size={16} className="text-success-600" />
              <a
                href={`mailto:${SITE.securityEmail}?subject=CryptX%20security%20report`}
                className="text-sm font-semibold text-ink dark:text-white"
              >
                {SITE.securityEmail}
              </a>
              <CopyButton
                value={SITE.securityEmail}
                label="Copy"
                className="border-success-200 bg-success-50 text-success-700 dark:border-success-700/30 dark:bg-success-700/15 dark:text-success-500"
              />
            </div>

            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-slatey">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success-500" />
                Include the affected version and a clear description.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success-500" />
                Add minimal steps to reproduce, without exposing real user data.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success-500" />
                Give us a reasonable time to respond before any public disclosure.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>

      <section className="cx-container pb-20">
        <Reveal>
          <div className="cx-card flex flex-col items-start gap-4 border-warn-100 bg-warn-50/60 p-6 sm:flex-row sm:items-center dark:border-warn-700/30 dark:bg-warn-700/10">
            <AlertTriangle className="shrink-0 text-warn-600" size={22} />
            <div>
              <h3 className="text-base font-bold text-ink dark:text-white">Never send secrets</h3>
              <p className="mt-1 text-sm leading-relaxed text-slatey">
                Do <strong>not</strong> include your master password, recovery key, vault exports, or any real
                credentials in a report or email. A good report describes the issue; it does not contain the
                data an attacker would want.
              </p>
            </div>
            <span className="hidden shrink-0 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-warn-700 shadow-sm dark:bg-ink-soft sm:flex">
              <Lock size={13} /> No vault data collected
            </span>
          </div>
        </Reveal>
      </section>
    </>
  );
}
