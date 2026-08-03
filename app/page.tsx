import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/hero";
import Script from "next/script";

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

      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Confidence Mmesoma",
            jobTitle: "Full Stack Developer",
            url: "https://confidence-portfolio-rho.vercel.app",
            image: "https://confidence-portfolio-rho.vercel.app/profile.png",
            sameAs: [
              "https://github.com/confidence-mmesoma/",
              "https://www.linkedin.com/in/confidence-mmesoma/",
              "https://x.com/mellydottech",
            ],
            knowsAbout: [
              "React",
              "Next.js",
              "TypeScript",
              "JavaScript",
              "Node.js",
              "Express.js",
              "PostgreSQL",
              "Tailwind CSS",
              "REST APIs",
            ],
          }),
        }}
      />
    </>
  );
}
