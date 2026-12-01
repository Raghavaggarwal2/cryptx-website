import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { Database, Smartphone, BarChart3, Mail, Lock } from "lucide-react";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How the CryptX website handles data versus how the CryptX app stores your vault locally. Analytics, hosting logs, third parties, retention, and contact.",
  path: "/privacy",
});

const SECTIONS = [
  {
    icon: Database,
    title: "Website data vs. app vault data",
    body: "These are separate. The CryptX website is a marketing and distribution site. The CryptX app stores your vault locally on your device. The website never receives your master password, recovery key, or vault contents, because the app does not upload them.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    body: "By default, this website uses no third-party tracking and collects no personal analytics. If download or page-view analytics are enabled later, they will be privacy-conscious aggregate metrics (e.g. button clicks, platform) and will be disclosed here and in the download flow.",
  },
  {
    icon: Smartphone,
    title: "Download events",
    body: "Downloading an APK is a static file fetch. We do not require an account to download. If download analytics are enabled, they record only aggregate counts and platform — never your vault data or identity.",
  },
  {
    icon: Lock,
    title: "Hosting & infrastructure logs",
    body: "Our hosting/CDN may temporarily log standard request metadata such as IP address, user agent, and request path to operate and secure the site. These logs are governed by the hosting provider and are not used to identify your vault or credentials. See the provider's policy for retention details.",
  },
  {
    icon: Mail,
    title: "Third-party services",
    body: "The website is designed to avoid unnecessary third-party scripts. Any third-party service (e.g. hosting, CDN, future analytics) will be listed here with its purpose. None of them receive your CryptX vault data.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        description="Last updated 2026-12-01. This policy explains what the CryptX website collects and, just as importantly, what it never sees: your vault."
      />

      <section className="cx-container cx-section space-y-6">
        <Reveal>
          <div className="cx-card border-brand-200 bg-brand-50/50 p-6 dark:border-ink-muted dark:bg-ink-soft/50">
            <p className="text-sm leading-relaxed text-slatey">
              <strong className="text-ink dark:text-white">In short:</strong> the website is a static
              storefront. It has no account system and no access to the encrypted vault that lives only in the
              CryptX app on your device. We do not ask for, and cannot see, your master password, recovery
              key, or saved credentials.
            </p>
          </div>
        </Reveal>

        {SECTIONS.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 0.05}>
            <div className="cx-card p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-ink-muted dark:text-brand-300">
                  <s.icon size={18} />
                </span>
                <h2 className="text-lg font-bold text-ink dark:text-white">{s.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slatey">{s.body}</p>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="cx-card p-6">
            <h2 className="text-lg font-bold text-ink dark:text-white">Data retention & your rights</h2>
            <p className="mt-3 text-sm leading-relaxed text-slatey">
              Because the website does not create user accounts, there is no profile data to delete. For any
              questions about how this site handles data, or to reach the project, use the contact page. If
              analytics are ever enabled, you will be able to opt out, and we will explain retention periods
              here.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="cx-card p-6">
            <h2 className="text-lg font-bold text-ink dark:text-white">Changes to this policy</h2>
            <p className="mt-3 text-sm leading-relaxed text-slatey">
              If this policy changes, the updated version will be posted here with a new “last updated” date.
              Material changes will be called out on the site.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
