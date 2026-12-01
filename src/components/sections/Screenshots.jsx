"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import { PhoneFrame, AppScreen } from "@/components/screenshots/PhoneFrame";

const SCREENS = [
  { name: "welcome", label: "Welcome", detail: "Create a local vault with no account required." },
  { name: "unlock", label: "Unlock", detail: "Master password and optional device biometrics." },
  { name: "dashboard", label: "Dashboard", detail: "Fast search and overview of stored items." },
  { name: "vault", label: "Vault", detail: "Organized logins, cards, and Wi-Fi credentials." },
  { name: "credential", label: "Credential", detail: "Masked secrets with one-tap copy and reveal." },
  { name: "generator", label: "Generator", detail: "Cryptographically random passwords offline." },
  { name: "health", label: "Password health", detail: "Local checks for weak or reused passwords." },
  { name: "notes", label: "Secure notes", detail: "Encrypted notes for recovery codes and keys." },
  { name: "settings", label: "Settings", detail: "Auto-lock timers, backups, and vault export." },
];

export default function Screenshots() {
  const [active, setActive] = useState(2);
  const current = SCREENS[active] || SCREENS[0];

  return (
    <section className="cx-section overflow-hidden border-y border-ink/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#0c0c0f]">
      <div className="cx-container">
        <Reveal>
          <SectionHeading
            eyebrow="App screens"
            title="A calm, private vault in your pocket"
            description="Explore the illustrative CryptX app screens — designed for clarity and zero distraction."
          />
        </Reveal>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="grid gap-2">
            {SCREENS.map((s, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors duration-150 ${
                    isSelected
                      ? "border-ink/[0.14] bg-[#fafafa] text-ink dark:border-white/[0.14] dark:bg-[#16161a] dark:text-[#f4f4f5]"
                      : "border-transparent text-slatey hover:bg-[#fafafa] hover:text-ink dark:text-[#a1a1aa] dark:hover:bg-[#141418] dark:hover:text-[#f4f4f5]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#6b7487] dark:text-[#71717a]">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{s.label}</p>
                      {isSelected ? (
                        <p className="mt-0.5 text-xs text-slatey dark:text-[#a1a1aa]">{s.detail}</p>
                      ) : null}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <VaultSpotlight className="flex min-h-[580px] flex-col items-center justify-center !p-8">
            <PhoneFrame>
              <AppScreen name={current.name} />
            </PhoneFrame>
            <p className="mt-4 font-mono text-xs text-[#6b7487] dark:text-[#a1a1aa]">
              0{active + 1} · {current.label}
            </p>
          </VaultSpotlight>
        </div>
      </div>
    </section>
  );
}
