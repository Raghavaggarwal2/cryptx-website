import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { FEATURES } from "@/data/features";
import { ArrowRight } from "lucide-react";

export default function FeaturesShowcase() {
  return (
    <section className="cx-container cx-section" id="features">
      <Reveal>
        <SectionHeading
          eyebrow="Features"
          title="Everything your vault needs, nothing it doesn't"
          description="CryptX focuses on the essentials of a private, local-first password manager — built to be calm, fast, and trustworthy."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const isWide = i === 0 || i === FEATURES.length - 1;
          return (
            <Reveal
              key={f.id}
              delay={i * 0.04}
              className={isWide ? "lg:col-span-2" : ""}
            >
              <VaultSpotlight className="flex h-full flex-col justify-between">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                    <Icon name={f.icon} size={18} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 text-base font-medium text-ink dark:text-[#f4f4f5]">
                    {f.title}
                  </h3>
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

      <Reveal className="mt-10 flex justify-center">
        <Button href="/features" variant="outline" iconRight={ArrowRight}>
          See all features
        </Button>
      </Reveal>
    </section>
  );
}
