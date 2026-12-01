"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download, ShieldCheck } from "lucide-react";
import { NAV_LINKS } from "@/lib/metadata";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const regularLinks = NAV_LINKS.filter((l) => !l.highlight);
  const ctaLink = NAV_LINKS.find((l) => l.highlight);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 pt-3 transition-[padding] duration-200">
      <div className="cx-container">
        <nav
          aria-label="Primary"
          className={`flex h-14 items-center justify-between rounded-2xl px-4 transition-[background-color,border-color,box-shadow] duration-200 sm:px-5 ${
            scrolled
              ? "border border-ink/[0.1] bg-[#fafafa]/85 shadow-card backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0c0c0f]/85"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Left: Brand + quiet local-first indicator */}
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden items-center gap-1.5 rounded-md border border-ink/[0.08] bg-white px-2 py-0.5 font-mono text-[11px] text-slatey lg:inline-flex dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#a1a1aa]">
              <span className="h-1.5 w-1.5 rounded-full bg-success-600 dark:bg-success-500" aria-hidden />
              local-first
            </span>
          </div>

          {/* Center: Architectural Nav Rail with shared layoutId active pill */}
          <div className="hidden items-center gap-1 rounded-xl border border-ink/[0.08] bg-white/90 p-1 backdrop-blur-md md:flex dark:border-white/[0.08] dark:bg-[#111114]/90">
            {regularLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "text-ink dark:text-[#f4f4f5]"
                      : "text-slatey hover:text-ink dark:text-[#a1a1aa] dark:hover:text-[#f4f4f5]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 -z-10 rounded-lg border border-ink/[0.08] bg-[#eceff4] dark:border-white/[0.08] dark:bg-[#1c1c22]"
                    />
                  ) : null}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right: Theme Toggle + Primary Action */}
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            {ctaLink ? (
              <Link
                href={ctaLink.href}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-700 active:scale-[0.98] dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
              >
                <Download size={15} strokeWidth={1.5} />
                {ctaLink.label}
              </Link>
            ) : null}
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/[0.08] bg-white text-slatey dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#a1a1aa]"
            >
              {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-ink/[0.08] bg-white p-3 shadow-card md:hidden dark:border-white/[0.08] dark:bg-[#111114]"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:text-[#f4f4f5] dark:hover:bg-[#1a1a1e]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                        0{i + 1}
                      </span>
                      {link.label}
                    </span>
                    {link.highlight ? (
                      <Download size={15} strokeWidth={1.5} className="text-brand-600 dark:text-brand-400" />
                    ) : null}
                  </Link>
                ))}
                <Link
                  href="/security"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slatey transition-colors duration-150 hover:bg-[#eceff4] hover:text-ink dark:text-[#a1a1aa] dark:hover:bg-[#1a1a1e] dark:hover:text-[#f4f4f5]"
                >
                  <ShieldCheck size={15} strokeWidth={1.5} />
                  Security model
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
