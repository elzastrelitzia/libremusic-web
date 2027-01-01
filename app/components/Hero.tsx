import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import * as motion from "motion/react-client";

import { EASE } from "../lib/motion";
import { REPO_URL } from "../lib/site";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-5 pt-24 pb-12 border-b border-line">
      <div
        aria-hidden="true"
        className="mobile-hidden pointer-events-none absolute top-[13%] right-[6%] w-16 sm:top-[18%] sm:right-[8%] sm:w-48 lg:top-[18%] lg:right-[8%] lg:w-48"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.06, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: -12 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          className="motion aspect-[24/19] w-full bg-[#FFFFFFAF]"
          style={{
            maskImage: `url(${BASE}/heart.svg)`,
            WebkitMaskImage: `url(${BASE}/heart.svg)`,
            maskRepeat: "no-repeat",
            maskSize: "contain",
            maskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            WebkitMaskPosition: "center",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[13%] left-[-6%] w-48 max-sm:top-[-8%] max-sm:bottom-auto sm:top-[-16%] sm:bottom-auto sm:left-[-15%] sm:w-lg lg:top-[-16%] lg:bottom-auto lg:left-[-15%] lg:w-lg"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.06, rotate: 26 }}
          animate={{ opacity: 1, scale: 1, rotate: 18 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.32 }}
          className="motion aspect-square w-full"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            className="motion h-full w-full bg-muted/30"
            style={{
              maskImage: `url(${BASE}/star12.svg)`,
              WebkitMaskImage: `url(${BASE}/star12.svg)`,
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
      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="motion max-w-[18ch] text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Play almost any song, even offline.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.32 }}
          className="motion mt-5 max-w-[42ch] text-base leading-relaxed text-ink mix-blend-difference sm:text-lg"
        >
          Fast, synced lyrics, offline listening and ad-free.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.44 }}
          className="motion mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition duration-200 hover:bg-ink-2 active:scale-[0.98]"
          >
            <DownloadSimple size={17} weight="bold" />
            Get the App
          </a>
          <a
            href={REPO_URL}
            className="inline-flex items-center gap-2 rounded-full backdrop-blur-xl bg-black/67 border border-line-strong px-5 py-3 text-sm font-medium text-ink transition duration-200 hover:border-ink active:scale-[0.98]"
          >
            <GithubLogo size={17} weight="bold" />
            Source Code
          </a>
        </motion.div>
      </div>
    </section>
  );
}
