import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { PhoneFrame, AppScreen } from "@/components/screenshots/PhoneFrame";
import { FEATURES, PLANNED_FEATURES } from "@/data/features";
import { buildMetadata } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Features",
  description:
    "Explore CryptX features: encrypted password vault, secure notes, password generator, password health, biometric unlock, categories, search, encrypted backup, master password protection, and automatic app lock.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="A focused, private password manager"
        description="CryptX includes the essentials of a local-first password manager — and nothing that would put your data in someone else's hands. Features below reflect the product brief; upcoming ideas are clearly marked as planned."
      />

      <section className="cx-container cx-section">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.id} delay={(i % 3) * 0.05}>
              <div className="cx-card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white dark:bg-ink-muted dark:text-brand-300">
                  <Icon name={f.icon} size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink dark:text-white">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slatey">{f.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                  {f.benefit}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-hair bg-brand-50/40 py-16 dark:border-ink-muted dark:bg-ink-soft/40">
        <div className="cx-container">
          <Reveal>
            <span className="cx-eyebrow">Roadmap</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink dark:text-white">
              Planned, not promised
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-slatey">
              These are ideas we&apos;re exploring. They are shown as <em>planned</em> so we never imply a
              feature is available before it ships.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_FEATURES.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.05}>
                <div className="cx-card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm dark:bg-ink-muted dark:text-brand-300">
                      <Icon name={f.icon} size={20} />
                    </span>
                    <Badge tone="neutral">Planned</Badge>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink dark:text-white">{f.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slatey">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-container cx-section">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink dark:text-white">
              See your vault in action
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-slatey">
              Every feature is built around the same idea: your vault stays on your device, encrypted by a
              key only you can derive. Explore the app experience, then download the official release when
              it&apos;s available.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/download" iconRight={ArrowRight}>
                Go to download
              </Button>
              <Button href="/security" variant="outline">
                How security works
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex justify-center">
            <PhoneFrame glow>
              <AppScreen name="vault" />
            </PhoneFrame>
          </Reveal>
        </div>
      </section>
    </>
  );
}
