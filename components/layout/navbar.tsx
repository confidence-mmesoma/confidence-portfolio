"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/50 bg-background/85 backdrop-blur-xl"
          : "bg-background/70 backdrop-blur-md md:bg-transparent md:backdrop-blur-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 md:grid md:grid-cols-[auto_1fr_auto]">
        <Link
          href="/"
          aria-label="Confidence Mmesoma home"
          className="shrink-0 rounded-md px-1 py-2"
        >
          <Image
            src="/images/logo.png"
            alt="Confidence Mmesoma logo"
            width={220}
            height={72}
            className="h-16 w-auto object-contain sm:h-14 md:h-16"
            priority
          />
        </Link>

        <nav className="hidden items-center justify-center gap-4 sm:gap-6 md:flex md:gap-8">
          <Link href="#home" className="text-sm md:text-base">
            Home
          </Link>
          <Link href="#services" className="text-sm md:text-base">
            Services
          </Link>
          <Link href="#projects" className="text-sm md:text-base">
            Projects
          </Link>
          <Link href="#about" className="text-sm md:text-base">
            About
          </Link>
          <Link href="#contact" className="text-sm md:text-base">
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 justify-self-end sm:gap-3">
          <ThemeToggle />

          <Link
            href="mailto:confidencemmesoma30@gmail.com"
            className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded border border-primary px-3 text-xs font-bold uppercase tracking-wider text-primary transition hover:bg-primary/5 sm:px-4 sm:text-sm md:px-5"
          >
            HIRE ME
          </Link>
        </div>
      </div>
    </header>
  );
}
