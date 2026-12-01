import { SITE } from "@/lib/metadata";

const ROUTES = [
  "",
  "/features",
  "/security",
  "/download",
  "/releases",
  "/installation",
  "/faq",
  "/privacy",
  "/terms",
  "/contact",
];

export default function sitemap() {
  const base = SITE.url.replace(/\/$/, "");
  return ROUTES.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
