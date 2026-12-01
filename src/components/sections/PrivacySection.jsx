import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { UserX, CloudOff, Smartphone, Eye } from "lucide-react";

const POINTS = [
  {
    icon: UserX,
    title: "No registration required",
    body: "CryptX does not ask for an email, phone number, or social login. You open the app and create a vault — that's it.",
  },
  {
    icon: CloudOff,
    title: "No mandatory cloud storage",
    body: "Your vault is stored on your device. Cloud sync is not required, and there is no account to upload your data to.",
  },
  {
    icon: Smartphone,
    title: "Local-first architecture",
    body: "CryptX is designed to work offline. Your credentials, generator, and health checks all function without a network.",
  },
  {
    icon: Eye,
    title: "You control access",
    body: "Only your master password (and optional biometrics you enable) can open the vault. Access stays with you.",
  },
];

export default function PrivacySection() {
  return (
    <section className="cx-section border-y border-ink/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#0c0c0f]">
      <div className="cx-container">
        <Reveal>
          <SectionHeading
            eyebrow="Privacy"
            title="Built around a simple idea: your data is yours"
            description="CryptX minimizes what it could ever know about you by keeping your vault on your device and avoiding accounts and cloud dependencies."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <VaultSpotlight className="flex h-full items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eceff4] text-[#4b5565] dark:bg-[#1a1a1e] dark:text-[#a1a1aa]">
                  <p.icon size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-base font-medium text-ink dark:text-[#f4f4f5]">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">{p.body}</p>
                </div>
              </VaultSpotlight>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-slatey dark:text-[#a3a9b8]">
            This website does not require an account either. We explain exactly what the site and the app
            collect in our <a href="/privacy" className="cx-link">Privacy Policy</a>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
