"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

export function FeaturedProject() {
  return (
    <Reveal>
      <section className="py-32">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Featured Project
            </p>

            <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">
              Project Spotlight
            </h2>

            <p className="mt-6 max-w-2xl text-muted-foreground">
              A showcase of problem solving, modern engineering, and scalable
              product thinking.
            </p>
          </motion.div>

          <motion.div
            className="
            mt-16
            overflow-hidden
            rounded-[40px]
            border
            border-border
            bg-card
          "
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="
              aspect-[16/9]
              w-full
              bg-muted
              flex
              items-center
              justify-center
            "
            >
              <span className="text-muted-foreground">Project Screenshot</span>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-wrap gap-3">
                {["Next.js", "TypeScript", "PostgreSQL", "Tailwind"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="
                    rounded-full
                    border
                    border-border
                    px-4
                    py-2
                    text-sm
                  "
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <h3 className="mt-8 text-3xl font-bold">Your Project Name</h3>

              <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                Describe the problem the project solves, the users it serves,
                the technologies used, and the impact it creates.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#"
                  className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-primary
                  px-6
                  py-3
                  font-medium
                  text-primary-foreground
                "
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#"
                  className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-border
                  px-6
                  py-3
                "
                >
                  GitHub
                  <FaGithub className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </Reveal>
  );
}
