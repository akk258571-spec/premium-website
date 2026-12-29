import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ilyawork.dev"),
  title: {
    default: "ILYA WORK — Digital studio",
    template: "%s — ILYA WORK",
  },
  description:
    "ILYA WORK — независимая digital-студия. Разработка сайтов, Telegram-ботов и Python-решений.",
  applicationName: "ILYA WORK",
  openGraph: {
    type: "website",
    siteName: "ILYA WORK",
    title: "ILYA WORK — Digital studio",
    description:
      "Сайты, Telegram-боты и Python-решения с вниманием к деталям.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <PageTransition />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
