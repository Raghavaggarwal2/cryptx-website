import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Terms",
  description:
    "Terms of use for the CryptX website and app. Local-first, no account, provided as-is. Read about acceptable use, disclaimers, and liability.",
  path: "/terms",
});

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing this website or using the CryptX application, you agree to these terms. If you do not agree, do not use the site or the app.",
  },
  {
    title: "2. The software is local-first",
    body: "CryptX is designed to store your vault on your own device. You are responsible for your master password and any recovery key you create. We cannot reset your master password or recover your vault for you.",
  },
  {
    title: "3. Acceptable use",
    body: "Use CryptX only for lawful purposes and in ways that respect the rights of others. Do not attempt to circumvent platform security, reverse-engineer the app for malicious ends, or use it to store unlawful material.",
  },
  {
    title: "4. No warranty (as-is)",
    body: "The website and app are provided “as is” and “as available” without warranties of any kind, to the maximum extent permitted by law. We do not warrant that the software is uninterrupted, error-free, or free of vulnerabilities.",
  },
  {
    title: "5. Limitation of liability",
    body: "To the fullest extent permitted by law, CryptX and its contributors are not liable for any indirect, incidental, or consequential damages, or for loss of data resulting from your use of the software, including loss of access due to a forgotten master password or lost recovery key.",
  },
  {
    title: "6. Intellectual property",
    body: "The CryptX name, brand, and website content are the property of the CryptX project or its licensors. The application is made available under its own license, which accompanies the release.",
  },
  {
    title: "7. Third-party platforms",
    body: "Distribution through platforms such as Google Play or the Apple App Store (where available) is subject to those platforms’ terms in addition to these. This website is the official source for the Android APK.",
  },
  {
    title: "8. Changes to terms",
    body: "We may update these terms. Material changes will be reflected by a new “last updated” date on this page.",
  },
  {
    title: "9. Contact",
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
      <section className="cx-container cx-section space-y-4">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.04}>
            <div className="cx-card p-6">
              <h2 className="text-base font-bold text-ink dark:text-white">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slatey">{s.body}</p>
            </div>
          </Reveal>
        ))}
        <Reveal>
          <p className="mx-auto max-w-3xl text-center text-xs text-slatey">
            This document is a starting template. The project owner should have it reviewed by qualified legal
            counsel for the actual jurisdiction before launch.
          </p>
        </Reveal>
      </section>
    </>
  );
}
