// app/components/CursorGlow.tsx
"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const smoothX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.25 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.25 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX - 140);
      y.set(e.clientY - 140);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseout", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseout", handleLeave);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: smoothX, y: smoothY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[280px] w-[280px] rounded-full md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(255,122,0,0.18)_0%,rgba(255,122,0,0.10)_22%,rgba(59,130,246,0.10)_40%,rgba(0,0,0,0)_72%)] blur-2xl" />
    </motion.div>
  );
}