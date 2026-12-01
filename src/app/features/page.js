import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const isWide = i === 0 || i === FEATURES.length - 1;
            const num = String(i + 1).padStart(2, "0");
            return (
              <Reveal
                key={f.id}
                delay={(i % 3) * 0.04}
                className={isWide ? "lg:col-span-2" : ""}
              >
                <VaultSpotlight className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                        <Icon name={f.icon} size={18} strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                        {num}
                      </span>
                    </div>
                    <h2 className="mt-5 text-base font-medium text-ink dark:text-[#f4f4f5]">
                      {f.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                      {f.description}
                    </p>
                  </div>
                  <p className="mt-6 font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                    {f.benefit}
                  </p>
                </VaultSpotlight>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="cx-section border-y border-ink/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#0c0c0f]">
        <div className="cx-container">
          <Reveal>
            <span className="cx-eyebrow">Roadmap</span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
              Planned, not promised
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slatey sm:text-lg dark:text-[#a1a1aa]">
              These are ideas we&apos;re exploring. They are marked as planned so we never imply a
              feature is available before it ships.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_FEATURES.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.04}>
                <VaultSpotlight className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                        <Icon name={f.icon} size={18} strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                        planned
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-medium text-ink dark:text-[#f4f4f5]">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                      {f.description}
                    </p>
                  </div>
                </VaultSpotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-container cx-section">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal>
            <span className="cx-eyebrow">Preview</span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
              See your vault{" "}
              <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
                in action
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slatey sm:text-lg dark:text-[#a1a1aa]">
              Every feature is built around the same idea: your vault stays on your device, encrypted by a
              key only you can derive. Explore the app experience, then download the official release.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/download" size="lg" iconRight={ArrowRight}>
                Go to download
              </Button>
              <Button href="/security" size="lg" variant="outline">
                How security works
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="flex justify-center lg:justify-end">
            <PhoneFrame>
              <AppScreen name="vault" />
            </PhoneFrame>
          </Reveal>
        </div>
      </section>
    </>
  );
}
