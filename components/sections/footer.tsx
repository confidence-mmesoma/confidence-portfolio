"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

export function Footer() {
  return (
    <Reveal>
      <footer
        id="footer"
        className="relative border-t border-border/50 py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div
            className="
    grid
    gap-10
    sm:gap-12
    lg:grid-cols-[1.8fr_0.6fr_0.6fr]
    lg:gap-24
  "
          >
            {/* Left */}

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold">Confidence</h2>

              <p className="justify-left mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Software Developer building scalable web applications, SaaS
                products, business websites, and digital experiences that help
                brands grow.
              </p>
            </motion.div>

            {/* Navigation */}

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-6 text-sm uppercase tracking-[0.25em] text-primary">
                Navigate
              </h3>

              <ul className="space-y-5">
                <li>
                  <Link href="/">Home</Link>
                </li>

                <li>
                  <Link href="#services">Services</Link>
                </li>

                <li>
                  <Link href="#projects">Projects</Link>
                </li>


                <li>
                  <Link href="#about">About</Link>
                </li>

                <li>
                  <Link href="#contact">Contact</Link>
                </li>
              </ul>
            </motion.div>

            {/* Connect */}

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-6 text-sm uppercase tracking-[0.25em] text-primary">
                Connect
              </h3>

              <ul className="space-y-5">
                <li>
                  <Link href="mailto:confidencemmesoma30@gmail.com">Email</Link>
                </li>

                <li>
                  <Link href="https://wa.me/234XXXXXXXXXX">WhatsApp</Link>
                </li>

                <li>
                  <Link
                    href="https://linkedin.com/in/confidence-mmesoma-b79a80270/"
                    target="_blank"
                  >
                    LinkedIn
                  </Link>
                </li>

                <li>
                  <Link href="https://github.com/" target="_blank">
                    GitHub
                  </Link>
                </li>

                <li>
                  <Link href="https://x.com/MellyWeb3_" target="_blank">
                    X
                  </Link>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}

          <div className="my-10 h-px bg-border sm:my-12 lg:my-16" />

          {/* Bottom */}

          <div className="flex flex-col gap-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
            <p>&copy;2026 Confidence Mmesoma. All rights reserved.</p>

            <p>Software Development. Problem Solving. Modern Experiences.</p>
          </div>
        </Container>
      </footer>
    </Reveal>
  );
}
