"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items = [], className = "" }) {
  const [open, setOpen] = useState(null);

  return (
    <div className={`divide-y divide-ink/[0.08] rounded-2xl border border-ink/[0.08] bg-white dark:divide-[#eef0f5]/[0.08] dark:border-[#eef0f5]/[0.08] dark:bg-[#11141c] ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const btnId = `faq-button-${i}`;
        return (
          <div key={i}>
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="text-[15px] font-medium text-ink dark:text-[#eef0f5]">{item.q}</span>
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                className={`shrink-0 text-[#6b7487] transition-transform duration-200 dark:text-[#7a8296] ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-slatey dark:text-[#a3a9b8]">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
