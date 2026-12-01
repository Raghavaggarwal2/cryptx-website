import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { SITE, buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Terms",
  description:
    "Terms of use for the CryptX website and app. Local-first, no account, provided as-is. Read about acceptable use, disclaimers, and liability.",
  path: "/terms",
});

const SECTIONS = [
  {
    title: "Acceptance of terms",
    body: "By accessing this website or using the CryptX application, you agree to these terms. If you do not agree, do not use the site or the app.",
  },
  {
    title: "The software is local-first",
    body: "CryptX is designed to store your vault on your own device. You are responsible for your master password and any recovery key you create. We cannot reset your master password or recover your vault for you.",
  },
  {
    title: "Acceptable use",
    body: "Use CryptX only for lawful purposes and in ways that respect the rights of others. Do not attempt to circumvent platform security, reverse-engineer the app for malicious ends, or use it to store unlawful material.",
  },
  {
    title: "No warranty (as-is)",
    body: "The website and app are provided “as is” and “as available” without warranties of any kind, to the maximum extent permitted by law. We do not warrant that the software is uninterrupted, error-free, or free of vulnerabilities.",
  },
  {
    title: "Limitation of liability",
    body: "To the fullest extent permitted by law, CryptX and its contributors are not liable for any indirect, incidental, or consequential damages, or for loss of data resulting from your use of the software, including loss of access due to a forgotten master password or lost recovery key.",
  },
  {
    title: "Intellectual property",
    body: "The CryptX name, brand, and website content are the property of the CryptX project or its licensors. The application is made available under its own license, which accompanies the release.",
  },
  {
    title: "Third-party platforms",
    body: "Distribution through platforms such as Google Play or the Apple App Store (where available) is subject to those platforms’ terms in addition to these. This website is the official source for the Android APK.",
  },
  {
    title: "Changes to terms",
    body: "We may update these terms. Material changes will be reflected by a new “last updated” date on this page.",
  },
  {
    title: "Contact",
    body: `Questions about these terms can be sent to ${SITE.contactEmail}. Security vulnerabilities should follow the responsible-disclosure process on the contact page.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description="Last updated 2026-12-01. A plain, honest summary of the rules for using the CryptX website and app."
      />

      <section className="cx-container cx-section">
        <div className="border-t border-ink/[0.08] dark:border-white/[0.08]">
          {SECTIONS.map((s, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.03}>
                <div className="grid gap-3 border-b border-ink/[0.08] py-6 sm:grid-cols-[48px_280px_1fr] sm:items-baseline sm:gap-6 dark:border-white/[0.08]">
                  <span className="font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                    {num}
                  </span>
                  <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                    {s.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="mt-8 font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
            Starting template — review with qualified legal counsel for your jurisdiction before
            commercial launch.
          </p>
        </Reveal>
      </section>
    </>
  );
}
