import {
  House,
  User,
  FolderKanban,
  NotebookPen,
  Mail,
} from "lucide-react";

export const navigationLinks = [
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "About",
    href: "/about",
    icon: User,
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    label: "Blog",
    href: "/blog",
    icon: NotebookPen,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: Mail,
  },
];