"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reduced from 1800ms to 1200ms for faster perceived load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-background
          "
          exit={{
            opacity: 0,
            pointerEvents: "none",
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center"
            >
              <Image
                src="/images/logo.png"
                alt="Confidence Mmesoma logo"
                width={330}
                height={120}
                className="h-28 w-auto object-contain sm:h-32 md:h-40"
                priority
                loading="eager"
              />
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="
                mx-auto
                mt-4
                h-[2px]
                bg-primary
              "
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
