"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Mail, MessageCircle, ArrowRight } from "lucide-react";

import { FaGithub, FaLinkedin, FaXTwitter, FaTiktok } from "react-icons/fa6";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";

const contacts = [
  {
    title: "Email",
    value: "confidencemmesoma30@gmail.com",
    icon: Mail,
    link: "mailto:confidencemmesoma30@gmail.com",
  },
  {
    title: "WhatsApp",
    value: "+234 9042697024",
    icon: MessageCircle,
    link: "https://wa.me/2349042697024",
  },
  {
    title: "TikTok",
    value: "@confidencemmeso",
    icon: FaTiktok,
    link: "https://www.tiktok.com/@confidencemmeso",
  },
  {
    title: "X",
    value: "@Mellydottech",
    icon: FaXTwitter,
    link: "https://x.com/Mellydottech",
  },
  {
    title: "LinkedIn",
    value: "confidence-mmesoma",
    icon: FaLinkedin,
    link: "https://linkedin.com/in/confidence-mmesoma/",
  },
  {
    title: "GitHub",
    value: "@Confidence",
    icon: FaGithub,
    link: "https://github.com/confidence-mmesoma",
  },
];

export function Contact() {
  return (
    <Reveal>
      <section
        id="contact"
        className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      >
        <Container>
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Contact
            </span>

            <h2 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Ready to build
              <br />
              something serious?
            </h2>

            <p className="mx-auto mt-3 sm:mt-4 md:mt-5 max-w-2xl text-sm sm:text-base md:text-lg text-muted-foreground">
              Available for freelance projects, startup collaborations, and
              software development opportunities.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:mt-12 md:gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {contacts.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >
                  <Link
                    href={item.link}
                    target="_blank"
                    className="
                    group
                    flex
                    flex-col
                    items-center
                    text-center
                    rounded-2xl
                    sm:rounded-3xl
                    border
                    border-border
                    bg-card/40
                    p-4
                    sm:p-5
                    md:p-6
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-primary/50
                    hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)]
                  "
                  >
                    <Icon className="h-5 sm:h-6 w-5 sm:w-6 text-primary" />

                    <h3 className="mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground break-words overflow-hidden max-w-full">
                      {item.value}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 md:mt-16">
            <Link
              href="mailto:confidencemmesoma30@gmail.com"
              className="
              inline-flex
              items-center
              justify-center
              gap-1.5
              rounded-full
              bg-primary
              px-5
              py-2.5
              text-xs
              font-medium
              text-primary-foreground
              transition-all
              hover:scale-105
              sm:px-8
              sm:py-4
              sm:text-sm
              md:text-base
              sm:gap-2
            "
            >
              Send Email
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>

            <a
              href="tel:+2349042697024"
              className="
              inline-flex
              items-center
              justify-center
              gap-1.5
              rounded-full
              border
              border-border
              px-5
              py-2.5
              text-xs
              font-medium
              transition-all
              hover:border-primary
              sm:px-8
              sm:py-4
              sm:text-sm
              md:text-base
              sm:gap-2
            "
            >
              Call Directly
            </a>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
