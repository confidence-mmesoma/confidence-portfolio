"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Home, User, FolderKanban, NotebookPen, Mail } from "lucide-react";

const links = [
  {
    href: "#home",
    label: "Home",
    icon: Home,
  },
  {
    href: "#services",
    label: "Services",
    icon: User,
  },
  {
    href: "#projects",
    label: "Projects",
    icon: FolderKanban,
  },
  {
    href: "#contact",
    label: "Contact",
    icon: Mail,
  },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="
        fixed
        bottom-0
        left-1/2
        z-50
        w-[95%]
        max-w-md
        -translate-x-1/2
        rounded-t-3xl
        border
        border-border/50
        border-b-0
        bg-background/80
        backdrop-blur-xl
        md:hidden
      "
    >
      <div className="flex items-center justify-around px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="
                flex
                flex-col
                items-center
                gap-1
                text-xs
                transition-all
              "
            >
              <Icon
                className={`
                  h-5 w-5
                  ${active ? "text-primary" : "text-muted-foreground"}
                `}
              />

              <span
                className={active ? "text-primary" : "text-muted-foreground"}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
