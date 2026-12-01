import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { FAQ_ITEMS } from "@/data/faq";
import { buildMetadata } from "@/lib/metadata";
import { MessageCircle } from "lucide-react";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about CryptX: accounts, storage, offline use, master password, biometric unlock, updates, APK verification, and iOS availability.",
  path: "/faq",
});

export default function FaqPage() {
  const pairs = [];
  for (let i = 0; i < FAQ_ITEMS.length; i += 2) {
    pairs.push(FAQ_ITEMS.slice(i, i + 2));
  }

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered honestly"
        description="Straight answers about how CryptX works and what it does (and doesn't) do with your data."
      />
      <section className="cx-container cx-section">
        <div className="grid gap-6 md:grid-cols-2">
          {pairs.map((pair, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 0.04}>
              <FaqAccordion items={pair} className="h-full" />
            </Reveal>
          ))}
        </div>
        <Reveal className="cx-card mt-10 flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
              <MessageCircle size={18} strokeWidth={1.5} />
            </span>
            <p className="text-sm text-slatey dark:text-[#a1a1aa]">
              Still have a question? Reach us on the{" "}
              <a href="/contact" className="cx-link font-medium">
                contact page
              </a>
              .
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex h-9 items-center rounded-lg border border-ink/[0.12] px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:border-white/[0.12] dark:text-[#f4f4f5] dark:hover:bg-[#1a1a1e]"
          >
            Contact us
          </a>
        </Reveal>
      </section>
    </>
  );
}
