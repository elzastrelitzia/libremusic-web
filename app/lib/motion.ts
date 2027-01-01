import type { MotionProps } from "motion/react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const reveal: Pick<
  MotionProps,
  "initial" | "whileInView" | "viewport" | "transition"
> = {
  initial: { opacity: 0, y: 8 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.5, ease: EASE, delay: 0.1 },
};
