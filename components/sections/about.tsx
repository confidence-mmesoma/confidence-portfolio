"use client";

import { motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

export function About() {
  return (
    <Reveal>
      <section
        id="about"
        className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-32"
      >
        {/* Background Glow */}

        <div
          className="
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/5
          blur-[150px]
        "
        />

        <Container>
          {/* Section Title */}

          <div className="mx-auto mb-8 sm:mb-10 md:mb-12 max-w-4xl text-center">
            <p className="font-bold mb-4 text-sm uppercase tracking-[0.3em] text-primary">
              About Me
            </p>

            <h2 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Building products with
              <br />
              purpose and precision.
            </h2>
          </div>

          {/* Main Wrapper */}

          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
            relative
            overflow-hidden
            rounded-[36px]
            border
            border-primary/20
            bg-card/40
            backdrop-blur-xl
          "
          >
            {/* Top Stats */}

            <div
              className="
              grid
              gap-4
              border-b
              border-border
              px-3
              py-4
              text-center
              sm:grid-cols-3
              sm:gap-6
              sm:px-4
              sm:py-6
              md:px-8
              md:py-8
            "
            >
              <div className="rounded-2xl bg-background/60 p-3 sm:p-4">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                  10+
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  Projects Built
                </p>
              </div>

              <div className="rounded-2xl bg-background/60 p-3 sm:p-4">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                  4+
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  Years Learning & Building
                </p>
              </div>

              <div className="rounded-2xl bg-background/60 p-3 sm:p-4">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
                  100%
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  Client Focused
                </p>
              </div>
            </div>

            {/* Middle Content */}

            <div className="grid gap-4 p-4 sm:gap-6 sm:p-6 md:gap-8 md:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Left Card */}

              <motion.div
                whileHover={{ y: -6 }}
                className="
                rounded-[20px]
                sm:rounded-[25px]
                md:rounded-[30px]
                border
                border-primary/20
                bg-background/60
                p-4
                sm:p-6
                md:p-8
                shadow-xl
              "
              >
                <h3
                  className="
                  font-heading
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                  font-bold
                  leading-tight
                "
                >
                  I&apos;m Confidence -
                  <br />
                  software developer
                  <br />
                  building scalable
                  <br />
                  digital products.
                </h3>
              </motion.div>

              {/* Right Side */}

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">
                    What I Do
                  </p>

                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                    I build websites, web applications, business platforms,
                    portfolio websites, and custom digital solutions using
                    modern technologies focused on performance and scalability.
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primary">
                    My Focus
                  </p>

                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                    My focus is clean architecture, user experience, responsive
                    design, performance optimization, accessibility, and
                    building products that solve real business problems.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </Reveal>
  );
}
