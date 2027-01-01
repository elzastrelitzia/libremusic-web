"use client";

import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { motion } from "motion/react";

import { EASE } from "../lib/motion";
import { REPO_URL } from "../lib/site";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -72 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
      className="motion fixed inset-x-0 top-0 z-40 px-5 pt-4"
    >
      <nav className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-6 rounded-full border border-line bg-canvas/50 px-3 backdrop-blur-lg [@media(prefers-reduced-transparency:reduce)]:bg-canvas [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none">
        <a href="#top" className="flex items-center gap-1 px-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg`}
            alt=""
            width={24}
            height={24}
            className="h-[24px] w-[24px] invert"
          />
          <span className="text-[15px] font-medium tracking-tight">libremusic</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={REPO_URL}
            aria-label="Source Code"
            className="hidden items-center justify-center rounded-full p-2 text-muted transition-colors hover:text-ink sm:inline-flex"
          >
            <GithubLogo size={20} weight="bold" />
          </a>
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-sm font-medium text-canvas transition duration-200 hover:bg-ink-2 active:scale-[0.98]"
          >
            <DownloadSimple size={16} weight="bold" />
            Download
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
