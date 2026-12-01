import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { RELEASES } from "@/data/releases";
import { buildMetadata } from "@/lib/metadata";
import { Download, Check, Sparkles, Bug, ShieldCheck, CalendarX } from "lucide-react";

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

      <section className="cx-container cx-section">
        {!hasPublished ? (
          <Reveal>
            <div className="cx-card flex flex-col items-center gap-3 border-dashed p-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-ink-muted dark:text-brand-300">
                <CalendarX size={24} />
              </span>
              <h2 className="text-lg font-bold text-ink dark:text-white">No public releases yet</h2>
              <p className="max-w-md text-sm leading-relaxed text-slatey">
                CryptX hasn&apos;t published a signed release to the public yet. The planned first version is
                outlined below. Once it ships, this page will show real dates, checksums, and notes
                automatically.
              </p>
              <Button href="/download" size="sm" icon={Download}>
                Go to download
              </Button>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-10 space-y-8">
          {RELEASES.map((r, idx) => {
            const isPlanned = r.status === "planned";
            return (
              <Reveal key={r.version} delay={idx * 0.04}>
                <article className="cx-card overflow-hidden p-0">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair bg-brand-50/50 px-6 py-4 dark:border-ink-muted dark:bg-ink-soft/50">
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-extrabold text-ink dark:text-white">
                        CryptX {r.version}
                      </h2>
                      <Badge tone={isPlanned ? "neutral" : "success"}>
                        {isPlanned ? "Planned" : r.channel}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slatey">
                      <span>{r.minimumOs}</span>
                      <span aria-hidden>·</span>
                      <span>{r.releaseDate ? r.releaseDate : "Date TBA"}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {r.summary}
                    </p>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <ReleaseList icon={Sparkles} title="New features" items={r.features} tone="brand" />
                      <ReleaseList icon={Check} title="Improvements" items={r.improvements} tone="success" />
                      <ReleaseList icon={Bug} title="Bug fixes" items={r.fixes} tone="neutral" />
                      <ReleaseList
                        icon={ShieldCheck}
                        title="Security"
                        items={r.security}
                        tone="success"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button href="/download" variant="outline" icon={Download}>
            Download the latest version
          </Button>
        </Reveal>
      </section>
    </>
  );
}

function ReleaseList({ icon: IconCmp, title, items, tone }) {
  const tones = {
    brand: "text-brand-600",
    success: "text-success-600",
    neutral: "text-slatey",
  };
  return (
    <div>
      <h3 className={`flex items-center gap-2 text-sm font-bold ${tones[tone]} dark:text-slate-200`}>
        <IconCmp size={15} /> {title}
      </h3>
      {items && items.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {items.map((it, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-slatey">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
              {it}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-slate-400">None for this release.</p>
      )}
    </div>
  );
}
