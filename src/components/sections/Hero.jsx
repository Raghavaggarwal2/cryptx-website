"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, CloudOff, Lock, ArrowRight, UserX, Unlock } from "lucide-react";
import Button from "@/components/ui/Button";
import TrustPill from "@/components/ui/TrustPill";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import { PhoneFrame, AppScreen } from "@/components/screenshots/PhoneFrame";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const [unlocked, setUnlocked] = useState(true);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
  };
  const item = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  };

  return (
    <section className="relative overflow-hidden">
      <div className="cx-container grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
        {/* Left column: Editorial copy + Interactive Local Vault Inspector */}
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.div variants={item} className="cx-eyebrow">
            <DecryptedText
              text="Local-first · On-device vault · Zero cloud"
              animateOn="view"
              sequential
              speed={28}
              revealDirection="start"
            />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[60px] dark:text-[#f4f4f5]"
          >
            Your passwords.
            <br />
            Your device.{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              Your control.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slatey sm:text-lg dark:text-[#a1a1aa]"
          >
            CryptX is a local-first password manager that keeps your encrypted vault on your own
            device. No account, no remote sync, no compromise.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="/download" size="lg" icon={Download}>
              Download for Android
            </Button>
            <Button href="/security" size="lg" variant="outline" iconRight={ArrowRight}>
              Explore security
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-6 flex flex-wrap gap-2">
            <TrustPill icon={UserX}>No account required</TrustPill>
            <TrustPill icon={CloudOff}>Offline-first</TrustPill>
            <TrustPill icon={Lock}>Encrypted vault</TrustPill>
          </motion.div>

          {/* Compact Interactive Local Vault Inspector */}
          <motion.div variants={item} className="mt-8">
            <VaultSpotlight className="!p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.08] pb-3 dark:border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#eceff4] text-ink dark:bg-[#1a1a1e] dark:text-[#f4f4f5]">
                    {unlocked ? (
                      <Unlock size={14} strokeWidth={1.5} />
                    ) : (
                      <Lock size={14} strokeWidth={1.5} />
                    )}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="font-medium text-ink dark:text-[#f4f4f5]">vault.db</span>
                    <span className="text-[#6b7487] dark:text-[#71717a]">·</span>
                    <span className="text-[#6b7487] dark:text-[#71717a]">
                      {unlocked ? "Unlocked in memory" : "Encrypted at rest"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setUnlocked((v) => !v)}
                  className="inline-flex h-7 items-center rounded-md border border-ink/[0.1] bg-[#fafafa] px-2.5 font-mono text-[11px] font-medium text-ink transition-colors duration-150 hover:bg-[#eceff4] dark:border-white/[0.1] dark:bg-[#18181b] dark:text-[#f4f4f5] dark:hover:bg-[#27272a]"
                >
                  {unlocked ? "Lock vault" : "Decrypt preview"}
                </button>
              </div>

              <div className="mt-3 grid gap-2 font-mono text-xs sm:grid-cols-3">
                <div className="rounded-lg border border-ink/[0.06] bg-[#fafafa] px-3 py-2.5 dark:border-white/[0.06] dark:bg-[#09090b]">
                  <p className="text-[10px] text-[#6b7487] dark:text-[#71717a]">origin</p>
                  <p className="mt-0.5 truncate font-medium text-ink dark:text-[#f4f4f5]">
                    {unlocked ? (
                      <DecryptedText text="github.com" animateOn="view" sequential speed={25} />
                    ) : (
                      "0x9f4a...c2e1"
                    )}
                  </p>
                </div>

                <div className="rounded-lg border border-ink/[0.06] bg-[#fafafa] px-3 py-2.5 dark:border-white/[0.06] dark:bg-[#09090b]">
                  <p className="text-[10px] text-[#6b7487] dark:text-[#71717a]">username</p>
                  <p className="mt-0.5 truncate font-medium text-ink dark:text-[#f4f4f5]">
                    {unlocked ? (
                      <DecryptedText text="alex@cryptx.io" animateOn="view" sequential speed={25} />
                    ) : (
                      "0x3b81...77d0"
                    )}
                  </p>
                </div>

                <div className="rounded-lg border border-ink/[0.06] bg-[#fafafa] px-3 py-2.5 dark:border-white/[0.06] dark:bg-[#09090b]">
                  <p className="text-[10px] text-[#6b7487] dark:text-[#71717a]">secret</p>
                  <p className="mt-0.5 truncate font-medium text-brand-600 dark:text-brand-400">
                    {unlocked ? (
                      <DecryptedText
                        text="k9#mP2!vQ8$x"
                        animateOn="hover"
                        sequential
                        speed={22}
                      />
                    ) : (
                      "aes256:8f2e"
                    )}
                  </p>
                </div>
              </div>
            </VaultSpotlight>
          </motion.div>
        </motion.div>

        {/* Right column: Full, unclipped Device Preview */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease }}
          className="flex justify-center"
        >
          <VaultSpotlight className="flex w-full items-center justify-center !p-8 sm:!p-10">
            <PhoneFrame>
              <AppScreen name="dashboard" />
            </PhoneFrame>
          </VaultSpotlight>
        </motion.div>
      </div>
    </section>
  );
}
