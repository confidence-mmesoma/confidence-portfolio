"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

import { ChevronDown } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Discovery & Strategy",
    description:
      "Understanding business goals, user needs and technical requirements before development begins.",
    cardLabel: "THE FOUNDATION",
    cardTitle: "Projects Built On Clear Direction.",
    cardDescription:
      "Every successful product starts with proper planning. I work closely with clients to understand business objectives, define project scope and establish a roadmap that eliminates guesswork.",
    bottom1Title: "Research",
    bottom1Text:
      "Competitor analysis, user requirements and technical planning.",
    bottom2Title: "Roadmap",
    bottom2Text: "Clear milestones, timelines and development priorities.",
  },
  {
    id: 2,
    title: "Full-Stack Development",
    description:
      "Building scalable web applications using modern frontend and backend technologies.",
    cardLabel: "THE BUILD",
    cardTitle: "Modern Applications Built For Growth.",
    cardDescription:
      "Creating fast, responsive and scalable applications using modern technologies while maintaining clean architecture and long-term maintainability.",
    bottom1Title: "Frontend",
    bottom1Text: "React, Next.js, TypeScript and responsive interfaces.",
    bottom2Title: "Backend",
    bottom2Text: "Node.js, APIs, databases and secure server architecture.",
  },
  {
    id: 3,
    title: "API & Integrations",
    description:
      "Connecting payment gateways, CRMs and third-party platforms seamlessly.",
    cardLabel: "THE CONNECTION",
    cardTitle: "Systems Working Together Seamlessly.",
    cardDescription:
      "Integrating external services, automating workflows and connecting business tools into one efficient ecosystem.",
    bottom1Title: "Automation",
    bottom1Text: "Reduce repetitive work through integrated workflows.",
    bottom2Title: "Integration",
    bottom2Text: "Payments, CRMs, analytics and external APIs.",
  },
  {
    id: 4,
    title: "Optimization & Support",
    description:
      "Improving performance, security and long-term reliability after launch.",
    cardLabel: "THE EVOLUTION",
    cardTitle: "Performance That Keeps Improving.",
    cardDescription:
      "Continuous monitoring, bug fixing and optimization to ensure your product remains reliable, secure and fast.",
    bottom1Title: "Performance",
    bottom1Text: "Speed optimization and user experience improvements.",
    bottom2Title: "Maintenance",
    bottom2Text: "Updates, security patches and long-term support.",
  },
];

// ─── Shared detail card (used in both layouts) ──────────────────────────────
function ServiceDetail({ service }: { service: (typeof services)[0] }) {
  return (
    <motion.div
      key={service.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col"
    >
      {/* BIG CARD */}
      <div
        className="
          flex-1
          rounded-[20px] sm:rounded-[25px] md:rounded-[30px]
          border border-primary/30
          bg-primary/5
          p-4 sm:p-6 md:p-8
          backdrop-blur-xl
          hover:shadow-[0_0_80px_rgba(212,175,55,0.15)]
          transition-all duration-700
        "
      >
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-primary">
          {service.cardLabel}
        </p>
        <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
          {service.cardTitle}
        </h3>
        <p className="mt-4 sm:mt-5 md:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
          {service.cardDescription}
        </p>
      </div>

      {/* BOTTOM CARDS */}
      <div className="mt-4 sm:mt-5 md:mt-6 grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 md:grid-cols-2">
        <div className="rounded-[18px] sm:rounded-[24px] md:rounded-[28px] border border-border p-4 sm:p-5 md:p-8">
          <h4 className="text-lg sm:text-xl md:text-2xl font-bold">
            {service.bottom1Title}
          </h4>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-muted-foreground">
            {service.bottom1Text}
          </p>
        </div>
        <div className="rounded-[18px] sm:rounded-[24px] md:rounded-[28px] border border-border p-4 sm:p-5 md:p-8">
          <h4 className="text-lg sm:text-xl md:text-2xl font-bold">
            {service.bottom2Title}
          </h4>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-muted-foreground">
            {service.bottom2Text}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Mobile accordion ──────────────────────────────────────
function MobileAccordion() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="flex flex-col divide-y divide-border border-t border-b border-border">
      {services.map((service, index) => {
        const isOpen = openId === service.id;

        return (
          <div key={service.id}>
            {/* Accordion trigger */}
            <button
              onClick={() => toggle(service.id)}
              className="flex w-full items-center justify-between py-4 text-left touch-manipulation"
            >
              <div className="flex items-center gap-3">
                {/* Numbered dot, styled like the desktop timeline nodes */}
                <span
                  className="
                    flex h-6 w-6 shrink-0 items-center justify-center
                    rounded-full border border-primary
                    bg-background text-sm font-semibold
                    shadow-[0_0_20px_rgba(212,175,55,0.30)]
                  "
                >
                  {index + 1}
                </span>
                <h3 className="text-sm font-bold uppercase">{service.title}</h3>
              </div>

              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="ml-4 shrink-0 text-primary"
              >
                <ChevronDown size={18} />
              </motion.span>
            </button>

            {/* Accordion panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pb-5">
                    <p className="mb-4 text-xs text-muted-foreground">
                      {service.description}
                    </p>
                    <ServiceDetail service={service} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export function Services() {
  const [active, setActive] = useState(services[0]);

  return (
    <Reveal>
      <section
        id="services"
        className="relative isolate overflow-hidden py-16 sm:py-20 md:py-32"
      >
        <Container>
          {/* Heading */}
          <div className="mb-8 sm:mb-10 md:mb-12">
            <p className="text-primary font-heading text-sm sm:text-lg md:text-2xl font-bold">
              From Idea to Launch.
            </p>
            <div className="mt-3 sm:mt-4">
              <h3 className="max-w-2xl font-bold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                Concept to Launch.
                <br />
                Build with Precision.
              </h3>
            </div>
          </div>

          {/* ── MOBILE: accordion (hidden on lg+) ── */}
          <div className="lg:hidden">
            <MobileAccordion />
          </div>

          <div className="hidden lg:grid items-stretch gap-10 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div className="relative z-20 min-h-[500px]">
              <div
                className="
                  absolute left-1/2 top-[50px] bottom-[120px]
                  w-[2px] -translate-x-1/2 bg-primary/50
                "
              />

              {/* ITEM 1 */}
              <motion.div
                className="relative mb-6"
                initial={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <button
                  onClick={() => setActive(services[0])}
                  className="relative z-10 max-w-[260px] text-left"
                >
                  <h3 className="text-lg font-bold uppercase">
                    {services[0].title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {services[0].description}
                  </p>
                </button>
                <button
                  onClick={() => setActive(services[0])}
                  className="
                    absolute right-[calc(50%-20px)] top-4
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-primary bg-background
                    font-semibold shadow-[0_0_30px_rgba(212,175,55,0.4)]
                  "
                >
                  1
                </button>
              </motion.div>

              {/* ITEM 2 */}
              <motion.div
                className="relative mb-6 flex justify-end"
                initial={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <button
                  onClick={() => setActive(services[1])}
                  className="relative z-10 max-w-[260px] text-right"
                >
                  <h3 className="text-lg font-bold uppercase">
                    {services[1].title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {services[1].description}
                  </p>
                </button>
                <button
                  onClick={() => setActive(services[1])}
                  className="
                    absolute left-[calc(50%-20px)] top-4
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-primary bg-background
                    font-semibold shadow-[0_0_30px_rgba(212,175,55,0.4)]
                  "
                >
                  2
                </button>
              </motion.div>

              {/* ITEM 3 */}
              <motion.div
                className="relative mb-6"
                initial={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <button
                  onClick={() => setActive(services[2])}
                  className="relative z-10 max-w-[260px] text-left"
                >
                  <h3 className="text-lg font-bold uppercase">
                    {services[2].title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {services[2].description}
                  </p>
                </button>
                <button
                  onClick={() => setActive(services[2])}
                  className="
                    absolute right-[calc(50%-20px)] top-4
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-primary bg-background
                    font-semibold shadow-[0_0_30px_rgba(212,175,55,0.4)]
                  "
                >
                  3
                </button>
              </motion.div>

              {/* ITEM 4 */}
              <motion.div
                className="relative flex justify-end"
                initial={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <button
                  onClick={() => setActive(services[3])}
                  className="relative z-10 max-w-[260px] text-right"
                >
                  <h3 className="text-lg font-bold uppercase">
                    {services[3].title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {services[3].description}
                  </p>
                </button>
                <button
                  onClick={() => setActive(services[3])}
                  className="
                    absolute left-[calc(50%-20px)] top-1
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-primary bg-background
                    font-semibold shadow-[0_0_30px_rgba(212,175,55,0.4)]
                  "
                >
                  4
                </button>
              </motion.div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative z-10 flex h-full flex-col">
              <AnimatePresence mode="wait">
                <ServiceDetail key={active.id} service={active} />
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
