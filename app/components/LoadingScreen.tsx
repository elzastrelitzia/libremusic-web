"use client";

import { motion } from "motion/react";
import { useState, type CSSProperties } from "react";

import { EASE } from "../lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center [@media(prefers-reduced-motion:reduce)]:hidden"
    >
      <motion.div
        initial={{ "--hole": "0%" }}
        animate={{ "--hole": "120%" }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
        onAnimationComplete={() => setDone(true)}
        className="absolute inset-0 bg-canvas"
        style={
          {
            "--hole": "0%",
            maskImage:
              "radial-gradient(circle at 50% 50%, transparent 0%, transparent var(--hole), #000 calc(var(--hole) + 0.5px))",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, transparent 0%, transparent var(--hole), #000 calc(var(--hole) + 0.5px))",
          } as CSSProperties
        }
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        className="motion relative z-10"
      >
        <motion.img
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE, delay: 0.9 }}
          src={`${BASE}/logo.svg`}
          alt=""
          width={108}
          height={108}
          className="block h-24 w-24 invert"
        />
      </motion.div>
    </div>
  );
}
