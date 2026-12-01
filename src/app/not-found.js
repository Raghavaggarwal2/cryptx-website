import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="cx-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="cx-eyebrow">404</span>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink dark:text-white">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-slatey">
        The link may be outdated or the page may have moved. Head back to safety — your vault is fine.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/download" variant="outline">
          Go to download
        </Button>
      </div>
    </section>
  );
}
