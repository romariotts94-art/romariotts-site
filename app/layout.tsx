import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AssistantWidget } from "@/components/chat/assistant-widget";
import { siteConfig } from "@/lib/site";
import { CookieBanner } from "@/components/ui/cookie-banner";
import { getSiteUrl } from "@/lib/site-url";

const metadataBaseUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl),
  title: {
    default: `${siteConfig.name} — видеопродакшн в Москве`,
    template: `%s — ${siteConfig.name}`
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <AssistantWidget />
        <CookieBanner />
      </body>
    </html>
  );
}
