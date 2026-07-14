"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { TouchEvent } from "react";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  const handleTouchEnd = (event: TouchEvent<HTMLButtonElement>) => {
    event.preventDefault();
    toggleTheme();
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      onTouchEnd={handleTouchEnd}
      aria-label="Toggle theme"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background transition-all hover:scale-105 touch-manipulation"
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="h-4 w-4 dark:hidden" />
    </button>
  );
}



