import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/hero";

// Dynamically import below-the-fold components with lazy loading
const Services = dynamic(
  () =>
    import("@/components/sections/services").then((mod) => ({
      default: mod.Services,
    })),
  { loading: () => null },
);

const Projects = dynamic(
  () =>
    import("@/components/sections/projects").then((mod) => ({
      default: mod.Projects,
    })),
  { loading: () => null },
);

const About = dynamic(
  () =>
    import("@/components/sections/about").then((mod) => ({
      default: mod.About,
    })),
  { loading: () => null },
);

const Contact = dynamic(
  () =>
    import("@/components/sections/contact").then((mod) => ({
      default: mod.Contact,
    })),
  { loading: () => null },
);

const Footer = dynamic(
  () =>
    import("@/components/sections/footer").then((mod) => ({
      default: mod.Footer,
    })),
  { loading: () => null },
);

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
