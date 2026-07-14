import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { ThemeProvider } from "@/components/layout/theme-provider";
import { SiteLayout } from "@/components/layout/site-layout";

import { CursorFollower } from "@/components/shared/cursor-follower";
import { Preloader } from "@/components/shared/preloader";

import "./globals.css";
import "./performance.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap", // Use system font while loading
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://confidence-mmesoma.com"),
  title: {
    default: "Confidence Mmesoma | Software Developer",
    template: "%s | Confidence Mmesoma",
  },
  description:
    "Software Developer building scalable web products and seamless digital experiences. React, Next.js, TypeScript specialist.",
  keywords: [
    "Software Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Web Developer",
  ],
  authors: [{ name: "Confidence Mmesoma" }],
  creator: "Confidence Mmesoma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://confidence-mmesoma.com",
    siteName: "Confidence Mmesoma",
    title: "Confidence Mmesoma | Software Developer",
    description:
      "Software Developer building scalable web products and seamless digital experiences.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@confidence",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", inter.variable, "font-sans", "antialiased")}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#d4af37" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Preloader />

          <SiteLayout>
            <CursorFollower />
            {children}
          </SiteLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
