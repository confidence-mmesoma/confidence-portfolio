"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="
        fixed
        top-0
        left-0
        right-0
        z-[9999]
        h-[3px]
        origin-left
      "
    >
      <div
        className="
          h-full
          w-full
          bg-primary
          shadow-[0_0_18px_rgba(212,175,55,0.8)]
        "
      />
    </motion.div>
  );
}
