import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";

import { REPO_URL } from "../lib/site";

export function Hero() {
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-6xl items-center justify-center px-5 pt-24 pb-12">
      <div className="reveal flex max-w-2xl flex-col items-center text-center">
        <h1 className="max-w-[18ch] text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
          Play almost any song, even offline.
        </h1>
        <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted sm:text-lg">
          Fast, synced lyrics, and offline listening, and ad-free.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-ink-2 active:scale-[0.98]"
          >
            <DownloadSimple size={17} weight="bold" />
            Get the app
          </a>
          <a
            href={REPO_URL}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink active:scale-[0.98]"
          >
            <GithubLogo size={17} weight="bold" />
            Source code
          </a>
        </div>
      </div>
    </section>
  );
}
