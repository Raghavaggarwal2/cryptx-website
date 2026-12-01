import Button from "@/components/ui/Button";
import VaultSpotlight from "@/components/ui/VaultSpotlight";
import DecryptedText from "@/components/DecryptedText";
import { ArrowLeft, Download } from "lucide-react";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="cx-container flex min-h-[68vh] items-center justify-center py-16">
      <VaultSpotlight className="w-full max-w-2xl !p-8 text-center sm:!p-12">
        <span className="cx-eyebrow">
          <DecryptedText text="error 404 · route not found" animateOn="view" sequential speed={26} />
        </span>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl dark:text-[#f4f4f5]">
          We couldn&apos;t find{" "}
          <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
            that page
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slatey sm:text-base dark:text-[#a1a1aa]">
          The link may be outdated or the route may have moved. Head back to the vault overview or
          jump straight to downloads.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg" icon={ArrowLeft}>
            Back home
          </Button>
          <Button href="/download" size="lg" variant="outline" icon={Download}>
            Go to download
          </Button>
        </div>
      </VaultSpotlight>
    </section>
  );
}
