"use client";

import Image from "next/image";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

import { FaReact, FaNodeJs, FaGithub, FaGitAlt } from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
  SiFramer,
  SiVercel,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express", icon: SiExpress },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Vercel", icon: SiVercel },
];

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openCv = () => {
    window.open(
      "/resume/Confidence-Mmesoma-CV.pdf",
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <Reveal>
      <section
        id="home"
        className="relative isolate overflow-hidden px-0 pb-16 pt-20 sm:pb-20 sm:pt-24 md:pb-24 md:pt-32 lg:pb-28 lg:pt-40"
      >
        {/* Background Glow */}
        <div
          className="
          pointer-events-none
          absolute
          left-0
          top-0
          h-[400px]
          w-[400px]
          rounded-full
          bg-primary/5
          blur-[120px]
        "
        />

        <div
          className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
        "
          style={{
            backgroundImage:
              "linear-gradient(to right,currentColor 1px,transparent 1px),linear-gradient(to bottom,currentColor 1px,transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <Container>
          <div className="relative z-10 grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
            {/* ── Left Side ── */}
            <motion.div
              className="
                relative z-20
                order-2 lg:order-1
                flex flex-col justify-center
                py-8 lg:py-12
              "
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-4 text-xl font-medium text-primary">
                Confidence Mmesoma
              </p>

              <h1
                className="
                  font-heading
                  text-3xl sm:text-4xl md:text-5xl lg:text-6xl
                  font-black tracking-tight leading-[1.05]
                "
              >
                I create reliable software that works.
              </h1>

              <p
                className="
                  mt-5 max-w-xl
                  text-sm sm:text-base md:text-lg
                  leading-relaxed text-muted-foreground
                "
              >
                Building fast, reliable websites and custom e-commerce stores.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    scrollToSection("projects");
                  }}
                  className="
                    relative z-30
                    inline-flex w-full items-center justify-center gap-2
                    rounded-full bg-primary
                    px-6 py-3
                    font-medium text-primary-foreground
                    transition-all touch-manipulation
                    hover:scale-105
                    sm:w-auto sm:justify-start
                  "
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={openCv}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    openCv();
                  }}
                  className="
                    relative z-30
                    inline-flex w-full items-center justify-center gap-2
                    rounded-full border border-border
                    px-6 py-3
                    font-medium
                    transition-all touch-manipulation
                    hover:border-primary hover:bg-accent
                    sm:w-auto sm:justify-start
                  "
                >
                  View CV
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="
                    relative z-30
                    inline-flex w-full items-center justify-center
                    rounded-full border border-border
                    px-6 py-3
                    font-medium
                    transition-all touch-manipulation
                    hover:border-primary hover:bg-accent
                    sm:w-auto sm:justify-start
                  "
                >
                  Contact Me
                </button>
              </div>

              {/* Stats strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border/50 pt-6 sm:grid-cols-3">
                <div>
                  <h3 className="text-xl font-bold text-primary">4+ Years</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    of experience
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    Pixel Perfect
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    attention to detail
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    Open to Work
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    remote & freelance
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── Right Side — fills the full row height ── */}
            <div className="order-1 lg:order-2 flex items-center justify-center">
              <motion.div
                className="relative z-0 group w-full h-full flex items-center justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Glow rings */}
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" />
                <div
                  className="
                    absolute -inset-2 rounded-[36px]
                    bg-primary/20 blur-3xl opacity-70
                    transition-all duration-500
                    group-hover:opacity-100
                  "
                />

                <Image
                  src="/images/profile-optimized.webp"
                  alt="Confidence Mmesoma"
                  width={560}
                  height={640}
                  sizes="(min-width: 1024px) 400px, 60vw"
                  priority
                  className="
                    relative z-10
                    w-[82vw]
                    max-w-[260px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[420px]
                    max-h-[360px] sm:max-h-[440px] lg:max-h-[520px]
                    rounded-[32px]
                    border border-white/10
                    object-cover object-top
                    shadow-2xl
                    transition-all duration-500
                    group-hover:-translate-y-2 group-hover:scale-[1.02]
                  "
                  style={{
                    maskImage:
                      "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
                  }}
                />

                {/* Available badge */}
                <div
                  className="
                    absolute -bottom-4 -left-4 z-30
                    rounded-3xl border border-border/50
                    bg-background/90 backdrop-blur-xl
                    px-5 py-3 ms-2 shadow-2xl
                  "
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm">Available for Work</span>
                  </div>
                </div>

                {/* Role badge */}
                <div
                  className="
                    absolute top-2 -right-4 z-30
                    rounded-2xl border border-border/50
                    bg-background/90 backdrop-blur-xl
                    px-4 py-3 me-2 shadow-xl
                  "
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Software Developer
                  </p>
                </div>
              </motion.div>

              {/* Scroll Indicator - Desktop Only */}
              <div
                className="
    hidden
    lg:flex
    absolute
    -bottom-25
    left-1/2
    -translate-x-1/2
    flex-col
    items-center
    gap-3
    z-20
  "
              >
                <span
                  className="
      text-xs
      font-semibold
      uppercase
      tracking-[0.35em]
      text-muted-foreground
    "
                >
                  Scroll
                </span>

                <motion.div
                  animate={{
                    y: [0, 12, 0],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
      h-16
      w-px
      bg-gradient-to-b
      from-primary/80
      via-primary/40
      to-transparent
    "
                />
              </div>
            </div>
          </div>
        </Container>

        {/* Marquee — sits flush below the grid with tight spacing */}
        <div className="mt-10 pb-12 sm:pb-14 overflow-hidden">
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 z-10 h-full w-16 sm:w-32 bg-gradient-to-r from-background to-transparent" />
            <div className="absolute right-0 top-0 z-10 h-full w-16 sm:w-32 bg-gradient-to-l from-background to-transparent" />

            <div className="flex marquee">
              {[...technologies, ...technologies].map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={index}
                    className="
                      mx-3 flex items-center gap-3
                      rounded-full border border-primary/20
                      bg-card/80 px-6 py-3 backdrop-blur-xl
                      transition-all duration-500
                      hover:-translate-y-1 hover:border-primary
                      hover:text-primary hover:shadow-[0_0_35px_rgba(212,175,55,0.25)]
                    "
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
