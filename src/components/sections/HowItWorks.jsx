import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { Download, KeyRound, ShieldCheck, Plus, Lock } from "lucide-react";

const STEPS = [
  {
    icon: Download,
    title: "Install the app",
    body: "Get the official CryptX APK from this website and install it on your Android device.",
  },
  {
    icon: KeyRound,
    title: "Create a master password",
    body: "Choose a strong master password. It derives the key that encrypts your entire vault.",
  },
  {
    icon: ShieldCheck,
    title: "Set up recovery",
    body: "Create an encrypted backup with a recovery key so you can restore access if needed.",
  },
  {
    icon: Plus,
    title: "Add your credentials",
    body: "Save logins, cards, and notes. Generate strong, unique passwords as you go.",
  },
  {
    icon: Lock,
    title: "Access securely",
    body: "Unlock with your master password or biometrics. Your vault stays on your device.",
  },
];

export default function HowItWorks() {
  return (
    <section className="cx-container cx-section" id="how-it-works">
      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title="Up and running in five steps"
          description="CryptX is designed to be simple to start and safe by default — no account, no setup wizard standing between you and your vault."
        />
      </Reveal>

      <div className="relative mt-12">
        <div
          className="absolute left-0 right-0 top-6 hidden h-px bg-ink/[0.08] dark:bg-[#eef0f5]/[0.08] lg:block"
          aria-hidden
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.05} className="relative">
              <div className="flex flex-col items-center text-center">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-ink/[0.08] bg-white text-[#4b5565] shadow-soft dark:border-[#eef0f5]/[0.08] dark:bg-[#11141c] dark:text-[#a3a9b8]">
                  <s.icon size={18} strokeWidth={1.5} />
                </span>
                <span className="mt-4 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                  0{i + 1}
                </span>
                <h3 className="mt-1 text-base font-medium text-ink dark:text-[#eef0f5]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slatey dark:text-[#a3a9b8]">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
