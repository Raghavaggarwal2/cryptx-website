"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import { RefreshCw, ArrowLeft } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log unexpected runtime errors without exposing secrets.
    if (error) console.error(error);
  }, [error]);

  return (
    <section className="cx-container flex min-h-[68vh] items-center justify-center py-16">
      <VaultSpotlight className="w-full max-w-2xl !p-8 text-center sm:!p-12">
        <span className="cx-eyebrow">
          <DecryptedText
            text="error 500 · internal fault"
            animateOn="view"
            sequential
            speed={26}
          />
        </span>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl dark:text-[#f4f4f5]">
          Something went{" "}
          <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
            wrong
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slatey sm:text-base dark:text-[#a1a1aa]">
          An unexpected error occurred while rendering this page. Your local app vault is unaffected
          — try reloading or return home.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" icon={RefreshCw} onClick={() => reset?.()}>
            Try again
          </Button>
          <Button href="/" size="lg" variant="outline" icon={ArrowLeft}>
            Back home
          </Button>
        </div>
      </VaultSpotlight>
    </section>
  );
}
