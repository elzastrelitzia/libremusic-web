import * as motion from "motion/react-client";

import { reveal } from "../lib/motion";
import type { Release } from "../lib/release";
import { ReleaseCard } from "./ReleaseCard";

export function Download({ release }: { release: Release | null }) {
  return (
    <section
      id="download"
      className="scroll-mt-20 border-t border-line bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5">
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
