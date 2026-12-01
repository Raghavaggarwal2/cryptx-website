"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Search } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "privacy", label: "Vault & privacy" },
  { id: "security", label: "Security & recovery" },
  { id: "releases", label: "Updates & APK" },
];

function classify(index) {
  if (index <= 4) return "privacy";
  if (index <= 7) return "security";
  return "releases";
}

export default function FaqExplorer({ items = [] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [openKey, setOpenKey] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .map((item, idx) => ({ ...item, idx, cat: classify(idx) }))
      .filter((item) => {
        if (category !== "all" && item.cat !== category) return false;
        if (!q) return true;
        return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      });
  }, [items, query, category]);

  return (
    <div>
      {/* Search + Category filter bar */}
      <div className="flex flex-col gap-4 border-b border-ink/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08]">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "bg-ink text-white dark:bg-[#f4f4f5] dark:text-[#09090b]"
                    : "text-slatey hover:bg-[#eceff4] hover:text-ink dark:text-[#a1a1aa] dark:hover:bg-[#1a1a1e] dark:hover:text-[#f4f4f5]"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7487] dark:text-[#71717a]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions"
            aria-label="Search FAQ questions"
            className="h-9 w-full rounded-lg border border-ink/[0.1] bg-white pl-9 pr-3 text-sm text-ink placeholder:text-[#6b7487] focus:border-brand-600 focus:outline-none dark:border-white/[0.1] dark:bg-[#111114] dark:text-[#f4f4f5] dark:placeholder:text-[#71717a] dark:focus:border-brand-400"
          />
        </div>
      </div>

      {/* 2-column side-by-side independent architectural Q&A columns */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <p className="font-mono text-sm text-slatey dark:text-[#a1a1aa]">
            No questions match &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid items-start gap-x-12 md:grid-cols-2">
          {[filtered.filter((_, i) => i % 2 === 0), filtered.filter((_, i) => i % 2 === 1)].map(
            (col, colIdx) => (
              <div key={colIdx} className="flex flex-col">
                {col.map((item) => {
                  const isOpen = openKey === item.idx;
                  const num = String(item.idx + 1).padStart(2, "0");
                  return (
                    <div
                      key={item.idx}
                      className="border-b border-ink/[0.08] dark:border-white/[0.08]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? null : item.idx)}
                        className="flex w-full items-start justify-between gap-4 py-5 text-left"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                            {num}
                          </span>
                          <span className="text-[15px] font-medium leading-snug text-ink dark:text-[#f4f4f5]">
                            {item.q}
                          </span>
                        </span>
                        <Plus
                          size={16}
                          strokeWidth={1.5}
                          className={`mt-0.5 shrink-0 text-[#6b7487] transition-transform duration-200 dark:text-[#71717a] ${
                            isOpen ? "rotate-45 text-ink dark:text-[#f4f4f5]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 pl-9 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                              {item.a}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
