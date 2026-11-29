import type React from "react";
import type { Metadata, Viewport } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { THEME_BOOT } from "@/lib/theme";
import { ThemeObserver } from "@/components/site/theme-observer";
import { SkipLink } from "@/components/site/skip-link";
import { baseGraph, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f4f4f0",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — AI workflows for e-commerce teams`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME} — AI workflows for e-commerce teams`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} /></head>
      <body>
        <ThemeObserver />
        <JsonLd data={baseGraph()} />
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
