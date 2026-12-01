import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { RELEASES } from "@/data/releases";
import { buildMetadata } from "@/lib/metadata";
import { Download, Check, Plus, Bug, ShieldCheck, CalendarX } from "lucide-react";

export const metadata = buildMetadata({
  title: "Release Notes",
  description:
    "Chronological CryptX release history: versions, channels, new features, improvements, bug fixes, and security updates. The download page is the live source of truth for installable releases.",
  path: "/releases",
});

export default function ReleasesPage() {
  const hasPublished = RELEASES.some((r) => r.status === "stable" || r.status === "beta");

  return (
    <>
      <PageHeader
        eyebrow="Release Notes"
        title="What's shipping in CryptX"
        description="A chronological history of CryptX releases. The download page always reflects the latest installable version; this page explains what changed."
      />

      <section className="cx-container cx-section space-y-8">
        {!hasPublished ? (
          <Reveal>
            <VaultSpotlight className="flex flex-col items-center gap-4 border-dashed py-10 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                <CalendarX size={18} strokeWidth={1.5} />
              </span>
              <h2 className="text-lg font-medium text-ink dark:text-[#f4f4f5]">
                No public releases yet
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                The planned release roadmap is outlined below. Check the download page for the
                current installable APK status and checksums.
              </p>
              <Button href="/download" size="sm" icon={Download}>
                Go to download
              </Button>
            </VaultSpotlight>
          </Reveal>
        ) : null}

        <div className="space-y-6">
          {RELEASES.map((r, idx) => {
            const isPlanned = r.status === "planned";
            return (
              <Reveal key={r.version} delay={idx * 0.04}>
                <VaultSpotlight className="!p-0">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.08] px-6 py-4 dark:border-white/[0.08]">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-semibold tracking-tight text-ink dark:text-[#f4f4f5]">
                        CryptX {r.version}
                      </h2>
                      <span
                        className={`font-mono text-xs ${
                          isPlanned
                            ? "text-[#6b7487] dark:text-[#71717a]"
                            : "text-success-600 dark:text-success-500"
                        }`}
                      >
                        {isPlanned ? "planned" : r.channel}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
                      <span>{r.minimumOs}</span>
                      <span aria-hidden>·</span>
                      <span>{r.releaseDate ? r.releaseDate : "Date TBA"}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                      {r.summary}
                    </p>

                    <div className="mt-6 grid items-start gap-8 border-t border-ink/[0.08] pt-6 lg:grid-cols-[1.1fr_0.9fr] dark:border-white/[0.08]">
                      <ReleaseList icon={Plus} title="New features" items={r.features} />
                      <div className="space-y-6">
                        <ReleaseList icon={Check} title="Improvements" items={r.improvements} />
                        <ReleaseList icon={ShieldCheck} title="Security" items={r.security} />
                        <ReleaseList icon={Bug} title="Bug fixes" items={r.fixes} />
                      </div>
                    </div>
                  </div>
                </VaultSpotlight>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="flex justify-center pt-2">
          <Button href="/download" variant="outline" icon={Download}>
            Download the latest version
          </Button>
        </Reveal>
      </section>
    </>
  );
}

function ReleaseList({ icon: IconCmp, title, items }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-mono text-xs font-medium text-ink dark:text-[#f4f4f5]">
        <IconCmp size={15} strokeWidth={1.5} className="text-brand-600 dark:text-brand-400" />
        {title}
      </h3>
      {items && items.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {items.map((it, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]"
            >
              <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#6b7487] dark:text-[#71717a]">
                0{i + 1}
              </span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
          None for this release.
        </p>
      )}
    </div>
  );
}
