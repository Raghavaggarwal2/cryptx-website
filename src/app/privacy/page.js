import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { buildMetadata } from "@/lib/metadata";
import { Database, Smartphone, BarChart3, Mail, Lock, Clock, FileText } from "lucide-react";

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
  {
    icon: Clock,
    title: "Data retention & your rights",
    body: "Because the website does not create user accounts, there is no profile data to delete. For any questions about how this site handles data, or to reach the project, use the contact page. If analytics are ever enabled, you will be able to opt out, and we will explain retention periods here.",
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
          <VaultSpotlight>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="shrink-0 font-mono text-xs text-brand-600 dark:text-brand-400">
                summary
              </span>
              <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                <strong className="font-medium text-ink dark:text-[#f4f4f5]">In short:</strong> the
                website is a static storefront. It has no account system and no access to the encrypted
                vault that lives only in the CryptX app on your device. We do not ask for, and cannot
                see, your master password, recovery key, or saved credentials.
              </p>
            </div>
          </VaultSpotlight>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {SECTIONS.map((s, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={s.title} delay={(i % 2) * 0.04}>
                <VaultSpotlight className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                          <s.icon size={18} strokeWidth={1.5} />
                        </span>
                        <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                          {s.title}
                        </h2>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                        {num}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                      {s.body}
                    </p>
                  </div>
                </VaultSpotlight>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <VaultSpotlight>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <FileText size={18} strokeWidth={1.5} />
                </span>
                <h2 className="text-base font-medium text-ink dark:text-[#f4f4f5]">
                  Changes to this policy
                </h2>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                07
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
              If this policy changes, the updated version will be posted here with a new &ldquo;last
              updated&rdquo; date. Material changes will be called out on the site.
            </p>
          </VaultSpotlight>
        </Reveal>
      </section>
    </>
  );
}
