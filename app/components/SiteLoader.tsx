// app/components/SiteLoader.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SiteLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("site-loaded");

    if (hasLoaded) {
      setLoading(false);
      return;
    }

    const timer = window.setTimeout(() => {
      sessionStorage.setItem("site-loaded", "true");
      setLoading(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 220 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 h-[2px] bg-[#ff7a00]"
            />
            <motion.div
              initial={{ letterSpacing: "0.7em", opacity: 0 }}
              animate={{ letterSpacing: "0.45em", opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-[13px] font-semibold uppercase text-[#ff8a19]"
            >
              TOCHIN
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/50"
            >
              Independent 3D Visual Portfolio
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}