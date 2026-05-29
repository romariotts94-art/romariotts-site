import { siteConfig } from "@/lib/site";

function ensureAbsoluteUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "https://example.com";
  if (/^https?:\/\//i.test(trimmed)) return trimmed.replace(/\/$/, "");
  return `https://${trimmed.replace(/^\/+/, "").replace(/\/$/, "")}`;
}

export function getSiteUrl() {
  return ensureAbsoluteUrl(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl || "https://example.com");
}
