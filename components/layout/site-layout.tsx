import type { ReactNode } from "react";

import { Footer } from "./footer";
import { MobileNav } from "./mobile-nav";
import { Navbar } from "./navbar";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { BackToTop } from "@/components/shared/back-to-top";

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <BackToTop />

      <Navbar />

      <main className="flex-1 pb-24 sm:pb-0">{children}</main>

      <Footer />

      <MobileNav />
    </div>
  );
}
