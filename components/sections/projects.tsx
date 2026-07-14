"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

const projects = [
  {
    id: "01",
    category: "FULL-STACK / NEXT.JS",
    title: "SportSync Arena",
    description:
      "Full-stack SaaS platform for discovering and hosting football matches, with split payments, QR ticketing and player verification.",

    tags: ["Next.js", "Events", "Payments"],

    url: "/projects",
  },

  {
    id: "02",
    category: "SAAS PLATFORM",
    title: "Payroll Management System",

    description:
      "HR SaaS tool for generating accurate payslips, employee records, salary tax deductions, automated calculations and PDF exports.",

    tags: ["Next.js", "Payroll", "UI/UX"],

    url: "/projects",
  },

  {
    id: "03",
    category: "PORTFOLIO WEBSITE",

    title: "Personal Brand Portfolio",

    description:
      "Modern portfolio experience showcasing projects, technical expertise and digital products through an engaging user interface.",

    tags: ["React", "Portfolio", "UI/UX"],

    url: "/projects",
  },

  {
    id: "04",
    category: "PORTFOLIO WEBSITE",

    title: "Personal Brand Portfolio",

    description:
      "Modern portfolio experience showcasing projects, technical expertise and digital products through an engaging user interface.",

    tags: ["React", "Portfolio", "UI/UX"],

    url: "/projects",
  },
];

export function Projects() {
  return (
    <Reveal>
      <section
        id="projects"
        className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-32"
      >
        <Container>
          {/* Heading */}

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 sm:mb-10 md:mb-12 text-center"
          >
            <p className="text-primary font-heading text-sm sm:text-lg md:text-2xl font-bold">
              Projects.
            </p>

            <h2 className="mt-3 sm:mt-4 font-heading text-3xl sm:text-4xl md:text-5xl font-bold">
              Selected Build Projects
            </h2>
          </motion.div>

          {/* Cards */}

          <div className="space-y-6 md:space-y-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={{
                  opacity: 1,
                  y: 24,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                  margin: "0px 0px -80px 0px",
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                }}
                className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-border
        bg-card
        p-5
        sm:p-6
        md:p-8
        transition-all
        duration-500
        hover:border-primary/40
        hover:bg-primary/[0.03]
        hover:shadow-[0_0_60px_rgba(212,175,55,0.12)]
      "
              >
                {/* Glow */}
                <div
                  className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-700
          group-hover:opacity-100
        "
                >
                  <div
                    className="
            absolute
            left-1/2
            top-1/2
            h-[250px]
            w-[250px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-primary/10
            blur-[100px]
          "
                  />
                </div>

                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  {/* Left */}
                  <div className="flex-1">
                    <div className="mb-5 flex flex-wrap items-center gap-4">
                      <span
                        className="
                text-3xl
                font-black
                text-primary/25
                transition-all
                duration-500
                group-hover:scale-110
                group-hover:text-primary
              "
                      >
                        {project.id}
                      </span>

                      <span
                        className="
                rounded-full
                border
                border-primary/30
                px-4
                py-2
                text-xs
                uppercase
                tracking-[0.2em]
                text-primary
                transition-all
                duration-500
                group-hover:border-primary
              "
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="
              text-2xl
              md:text-3xl
              font-bold
              transition-all
              duration-500
              group-hover:text-primary
            "
                    >
                      {project.title}
                    </h3>

                    <p
                      className="
              mt-4
              max-w-3xl
              text-muted-foreground
              leading-relaxed
            "
                    >
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                  rounded-full
                  border
                  border-border
                  px-3
                  py-1.5
                  text-xs
                  transition-all
                  duration-300
                  group-hover:border-primary/40
                "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-start sm:items-center">
                    <Link
                      href={project.url}
                      className="
              relative
              z-30
              inline-flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-primary
              px-5
              py-3
              font-medium
              text-primary-foreground
              transition-all
              touch-manipulation
              duration-500
              hover:scale-105
              hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]
              sm:w-auto
            "
                    >
                      View Project
                      <ArrowRight
                        className="
                h-4
                w-4
                transition-transform
                duration-500
                group-hover:translate-x-1
              "
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
