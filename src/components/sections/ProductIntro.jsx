import Reveal from "@/components/ui/Reveal";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { KeyRound, CloudOff, ShieldCheck } from "lucide-react";

const POINTS = [
  {
    icon: KeyRound,
    title: "One master password",
    body: "Remember a single strong password. CryptX derives the key that encrypts everything else on your device.",
  },
  {
    icon: CloudOff,
    title: "Nothing required in the cloud",
    body: "Your vault is created and stored locally. There is no account to create and no server that holds your data.",
  },
  {
    icon: ShieldCheck,
    title: "Yours to control",
    body: "Unlock with biometrics, back up on your terms, and take your data with you. CryptX stays out of the way.",
  },
];

export default function ProductIntro() {
  return (
    <section className="cx-container cx-section">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="cx-eyebrow">Why CryptX</span>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[44px] dark:text-[#f4f4f5]">
            Your credentials, kept locally
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-slatey dark:text-[#a3a9b8]">
            Most password tools ask for an email account and sync your vault to remote servers. CryptX
            keeps your credentials in an encrypted vault on your own device, protected by a master
            password only you know.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-slatey dark:text-[#a3a9b8]">
            No email sign-up. No cloud account. No tracking. Just a quiet, private place for the logins,
            cards, and notes you care about.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-1">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <VaultSpotlight className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <p.icon size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-base font-medium text-ink dark:text-[#f4f4f5]">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">{p.body}</p>
                </div>
              </VaultSpotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
