import * as motion from "motion/react-client";

import { EASE, reveal } from "../lib/motion";
import type { Release } from "../lib/release";
import { ReleaseCard } from "./ReleaseCard";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Download({ release }: { release: Release | null }) {
  return (
    <section
      id="download"
      className="relative scroll-mt-20 overflow-hidden border-t border-line bg-surface py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[24%] right-[4%] w-24 sm:w-48"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.06, rotate: 28 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 14 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          className="motion aspect-[15/14] w-full"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            className="motion h-full w-full bg-[#FFFFFF]/30"
            style={{
              maskImage: `url(${BASE}/star3.svg)`,
              WebkitMaskImage: `url(${BASE}/star3.svg)`,
              maskRepeat: "no-repeat",
              maskSize: "contain",
              maskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "contain",
              WebkitMaskPosition: "center",
            }}
          />
        </motion.div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
        <motion.h2
          {...reveal}
          className="motion max-w-[18ch] text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Download
        </motion.h2>
        <motion.p
          {...reveal}
          className="motion max-w-[52ch] text-muted"
        >
          Straight from project&apos;s GitHub releases.
        </motion.p>

        <ReleaseCard initial={release} />
      </div>
    </section>
  );
}
