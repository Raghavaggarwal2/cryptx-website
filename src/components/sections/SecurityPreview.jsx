import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { KeyRound, Lock, Cpu, ShieldCheck, ArrowRight } from "lucide-react";

const POINTS = [
  {
    icon: KeyRound,
    title: "Master password & key derivation",
    body: "Your master password derives the encryption key using a key-derivation function. The key stays in memory while unlocked and never leaves the device.",
  },
  {
    icon: Lock,
    title: "Authenticated encryption at rest",
    body: "Vault data is encrypted with authenticated encryption, so stored content is both confidential and tamper-resistant.",
  },
  {
    icon: Cpu,
    title: "Protected device key storage",
    body: "Where the platform supports it, CryptX uses protected device storage for sensitive material, reducing exposure to extraction.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted database",
    body: "Your entries are kept in an encrypted database on the device, locked behind your master password and automatic app locking.",
  },
];

export default function SecurityPreview() {
  return (
    <section className="cx-container cx-section">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="cx-eyebrow">Security</span>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
            Security you can understand
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-slatey dark:text-[#a3a9b8]">
            CryptX is designed so the math does the protecting. We explain the model in plain language
            — no buzzwords, no overclaims — so you can decide for yourself.
          </p>
          <div className="mt-7">
            <Button href="/security" variant="secondary" iconRight={ArrowRight}>
              Read the security model
            </Button>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <VaultSpotlight className="flex h-full flex-col">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <p.icon size={18} strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 text-sm font-medium text-ink dark:text-[#f4f4f5]">{p.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slatey dark:text-[#a1a1aa]">{p.body}</p>
              </VaultSpotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
