import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import * as motion from "motion/react-client";

import { EASE } from "../lib/motion";
import { REPO_URL } from "../lib/site";

export function Hero() {
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-6xl items-center justify-center px-5 pt-24 pb-12">
      <div className="flex max-w-2xl flex-col items-center text-center">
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
          className="motion mt-5 max-w-[42ch] text-base leading-relaxed text-muted sm:text-lg"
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
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-ink transition duration-200 hover:border-ink active:scale-[0.98]"
          >
            <GithubLogo size={17} weight="bold" />
            Source Code
          </a>
        </motion.div>
      </div>
    </section>
  );
}
