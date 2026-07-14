"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorFollower() {
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
  });

  const y = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
  });

  useEffect(() => {
    // Only initialize on desktop devices
    const isDesktopDevice = window.innerWidth >= 768;

    if (!isDesktopDevice) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      setHovering(
        !!(
          target.closest("a") ||
          target.closest("button") ||
          target.closest("[data-cursor-hover]")
        ),
      );
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{ x, y }}
    >
      <motion.div
        className="
          flex
          items-center
          justify-center
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-primary/40
          bg-background/30
          backdrop-blur-md
        "
        animate={{
          width: hovering ? 72 : 18,
          height: hovering ? 72 : 18,
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 25,
        }}
      >
        {hovering && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.2em]
              text-primary
            "
          >
            View
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
