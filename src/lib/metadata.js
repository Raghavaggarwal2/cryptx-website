/**
 * Central site metadata: branding, navigation, and SEO defaults.
 * Owner-provided values (domain, email) use clearly-marked placeholders that
 * are not fabricated production facts.
 */

export const SITE = {
  name: "CryptX",
  shortName: "CryptX",
  tagline: "Your secrets. Your control.",
  heroHeadline: "Your passwords. Your device. Your control.",
  description:
    "CryptX is a privacy-first, local-first password manager. No account, no cloud, no compromise — your encrypted vault stays on your device, under your control.",
  // Placeholder domain. Replace with the real official domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://cryptx.example",
  downloadBaseUrl:
    process.env.NEXT_PUBLIC_DOWNLOAD_BASE_URL?.replace(/\/$/, "") ||
    "https://downloads.cryptx.example",
  contactEmail: process.env.CONTACT_EMAIL || "raghav05.work@gmail.com",
  securityEmail: process.env.CONTACT_EMAIL || "raghav05.work@gmail.com",
  twitter: "@cryptx",
  locale: "en_US",
};

export const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Security", href: "/security" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Download", href: "/download", highlight: true },
];

export const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Security", href: "/security" },
      { label: "Download", href: "/download" },
      { label: "Release Notes", href: "/releases" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Installation Guide", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

/** Build a canonical/OG metadata object for a route. */
export function buildMetadata({
  title,
  description,
  path = "/",
  type = "website",
}) {
  const url = `${SITE.url}${path}`;
  const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: SITE.twitter,
    },
  };
}
