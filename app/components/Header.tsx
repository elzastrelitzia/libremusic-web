"use client";

import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

import { REPO_URL } from "../lib/site";

export function Header() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const section = document.getElementById("screenshots");
    if (!section) return;

    let raf = 0;
    let lastY = window.scrollY;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const nearShots = section.getBoundingClientRect().top <= 80;
      if (y <= 8) {
        setHidden(false);
        lastY = y;
      } else if (nearShots && y > lastY + 8) {
        setHidden(true);
        lastY = y;
      } else if (y < lastY - 8) {
        setHidden(false);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      inert={hidden}
      className={`fixed inset-x-0 top-0 z-40 px-5 pt-4 transition-transform duration-300 ease-out motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : ""
      }`}
    >
      <nav className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-6 rounded-full border border-line bg-canvas/50 px-3 backdrop-blur-lg [@media(prefers-reduced-transparency:reduce)]:bg-canvas [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none">
        <a href="#top" className="flex items-center gap-1 px-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg`}
            alt=""
            width={24}
            height={24}
            className="h-[24px] w-[24px] dark:invert"
          />
          <span className="text-[15px] font-medium tracking-tight">libremusic</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={REPO_URL}
            aria-label="Source code"
            className="hidden items-center justify-center rounded-full p-2 text-muted transition-colors hover:text-ink sm:inline-flex"
          >
            <GithubLogo size={20} weight="bold" />
          </a>
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-sm font-medium text-canvas transition-colors hover:bg-ink-2 active:scale-[0.98]"
          >
            <DownloadSimple size={16} weight="bold" />
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}
