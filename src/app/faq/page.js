import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import FaqExplorer from "@/components/faq/FaqExplorer";
import { FAQ_ITEMS } from "@/data/faq";
import { buildMetadata } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about CryptX: accounts, storage, offline use, master password, biometric unlock, updates, APK verification, and iOS availability.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered honestly"
        description="Straight answers about how CryptX works and what it does (and doesn't) do with your data."
      />

      <section className="cx-container cx-section">
        <FaqExplorer items={FAQ_ITEMS} />

        <Reveal className="mt-12">
          <VaultSpotlight className="flex flex-col items-start justify-between gap-6 !p-8 sm:flex-row sm:items-center">
            <div>
              <span className="cx-eyebrow">
                <DecryptedText
                  text="Direct contact · Security & support"
                  animateOn="view"
                  sequential
                  speed={26}
                />
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl dark:text-[#f4f4f5]">
                Still have a{" "}
                <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
                  question?
                </span>
              </h2>
              <p className="mt-2 text-sm text-slatey dark:text-[#a1a1aa]">
                Reach out directly on the contact page for support or responsible disclosure.
              </p>
            </div>
            <Button href="/contact" size="lg" iconRight={ArrowRight}>
              Contact us
            </Button>
          </VaultSpotlight>
        </Reveal>
      </section>
    </>
  );
}
