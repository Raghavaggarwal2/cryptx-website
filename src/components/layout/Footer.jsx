import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/metadata";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#09090b]">
      <div className="cx-container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slatey dark:text-[#a3a9b8]">{SITE.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slatey dark:text-[#a3a9b8]">
              A privacy-first, local-first password manager. No account. No cloud. Your vault stays on
              your device.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-medium text-[#6b7487] dark:text-[#7a8296]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink transition-colors duration-150 hover:text-brand-600 dark:text-[#a3a9b8] dark:hover:text-[#eef0f5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/[0.08] pt-6 text-xs text-[#6b7487] dark:border-[#eef0f5]/[0.08] dark:text-[#7a8296] sm:flex-row sm:items-center">
          <p>© {year} CryptX. All rights reserved.</p>
          <p className="max-w-xl">
            CryptX is provided as-is. This site is the official source for downloads and release
            information. Verify checksums before installing.
          </p>
        </div>
      </div>
    </footer>
  );
}
