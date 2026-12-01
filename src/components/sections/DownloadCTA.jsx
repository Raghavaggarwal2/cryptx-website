import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import { Download, ShieldCheck, FileCheck, UserX } from "lucide-react";

const TRUST = [
  { icon: FileCheck, text: "Official APK with published checksum" },
  { icon: ShieldCheck, text: "Signed release you can verify" },
  { icon: UserX, text: "No account or email required" },
];

export default function DownloadCTA() {
  return (
    <section className="cx-container cx-section">
      <Reveal>
        <VaultSpotlight className="px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16">
          <span className="cx-eyebrow">
            <DecryptedText
              text="Official release · Verified checksum"
              animateOn="view"
              sequential
              speed={26}
            />
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
            Take control of{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              your passwords
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slatey sm:text-lg dark:text-[#a1a1aa]">
            Download the official CryptX app, verify the installer, and keep your vault on your own device.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/download" size="lg" icon={Download}>
              Download for Android
            </Button>
            <Button href="/releases" size="lg" variant="outline">
              View release notes
            </Button>
          </div>

          <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-[#6b7487] dark:text-[#71717a]">
            {TRUST.map((t) => (
              <li key={t.text} className="inline-flex items-center gap-2">
                <t.icon size={15} strokeWidth={1.5} />
                {t.text}
              </li>
            ))}
          </ul>
        </VaultSpotlight>
      </Reveal>
    </section>
  );
}
