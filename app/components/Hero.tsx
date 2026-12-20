import { DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";

import type { Screenshot } from "../lib/release";
import { REPO_URL } from "../lib/site";

export function Hero({ hero }: { hero?: Screenshot }) {
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-6xl items-center px-5 pt-24 pb-12">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="reveal">
          <h1 className="max-w-[15ch] text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
            Music streaming for everyone.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
            libremusic plays almost any song from YouTube Music, keeps lyrics in
            sync, and caches tracks so you can listen offline, also no ads btw.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#download"
              className="r-btn inline-flex items-center gap-2 bg-ink px-5 py-3 text-[15px] font-medium text-canvas transition-colors hover:bg-ink-2 active:scale-[0.98]"
            >
              <DownloadSimple size={17} weight="bold" />
              Download APK
            </a>
            <a
              href={REPO_URL}
              className="r-btn inline-flex items-center gap-2 border border-line-strong px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:border-ink active:scale-[0.98]"
            >
              <GithubLogo size={17} weight="bold" />
              Source code
            </a>
          </div>
        </div>

        {hero && (
          <div className="reveal mx-auto hidden w-full max-w-[260px] lg:block lg:max-w-[280px]">
            <div className="r-panel border border-line bg-surface-2 p-2.5">
              <div className="overflow-hidden rounded-[4px] border border-line">
                {/* next/image gains nothing on raw GitHub */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hero.src}
                  alt="libremusic home screen showing the library and playback controls"
                  width={hero.width}
                  height={hero.height}
                  fetchPriority="high"
                  decoding="async"
                  className="mx-auto h-auto max-h-[calc(100dvh-14rem)] w-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
