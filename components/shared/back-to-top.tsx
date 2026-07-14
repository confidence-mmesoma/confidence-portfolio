"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            scale: 0.7,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.7,
            y: 20,
          }}
          transition={{
            duration: 0.25,
          }}
          whileHover={{
            y: -4,
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            fixed
            bottom-17
            right-6
            z-[9998]
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-primary/30
            bg-background/90
            text-primary
            backdrop-blur-xl
            shadow-[0_0_25px_rgba(212,175,55,0.35)]
            transition-colors
            hover:border-primary
            hover:bg-primary
            hover:text-primary-foreground
          "
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
