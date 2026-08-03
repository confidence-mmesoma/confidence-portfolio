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
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://confidence-portfolio-rho.vercel.app"),
  title: {
    default: "Confidence Mmesoma | Software Developer",
    template: "%s | Confidence Mmesoma",
  },
  description:
    "Software Developer building scalable web products and seamless digital experiences. React, Next.js, JavaScript specialist.",
  keywords: [
    "Software Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Node.js",
    "Website Developer",
    "Web Developer",
    "Confidence Mmesoma",
    "Business Website Developer",
    "Web Application Developer",
  ],
  authors: [{ name: "Confidence Mmesoma" }],
  creator: "Confidence Mmesoma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://confidence-portfolio-rho.vercel.app",
    siteName: "Confidence Mmesoma",
    title: "Confidence Mmesoma | Software Developer",
    description:
      "Software Developer building scalable web products and seamless digital experiences.",
  },
 twitter: {
  card: "summary_large_image",
  title: "Mellydottech",
  description:
    "Full Stack Developer building scalable web applications.",
  images: ["/og-image.png"],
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
