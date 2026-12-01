import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function FaqSection({ items = [], limit, showAll = true }) {
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <section className="cx-container cx-section">
      <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, answered honestly"
            description="Straight answers about how CryptX works, what it stores, and how to stay safe."
          />
          {showAll ? (
            <div className="mt-7">
              <Button href="/faq" variant="outline" iconRight={ArrowRight}>
                Read all FAQs
              </Button>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.05}>
          <FaqAccordion items={shown} />
        </Reveal>
      </div>
    </section>
  );
}
