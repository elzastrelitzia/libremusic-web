import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  ArrowsClockwise,
  Devices,
  DotsThree,
  Palette,
  Prohibit,
  TextT,
  Translate,
  Waveform,
} from "@phosphor-icons/react/dist/ssr";
import * as motion from "motion/react-client";

import { reveal } from "../lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Proof = {
  file: string;
  title: string;
  body: string;
  alt: string;
  icon: typeof TextT;
  tint?: boolean;
};

const PROOF: Proof[] = [
  {
    file: "lyrics.png",
    title: "Synchronized lyrics",
    body: "Fetch, read, and edit lyrics. Synced lines follow the track.",
    alt: "libremusic lyrics screen with synced lines",
    icon: TextT,
  },
  {
    file: "normalization.png",
    title: "Audio normalization",
    body: "Even volume across every track, quiet or loud.",
    alt: "libremusic audio normalization settings",
    icon: Waveform,
  },
  {
    file: "themes.png",
    title: "Material You themes",
    body: "Dynamic color pulled from your wallpaper, on your terms.",
    alt: "libremusic Material You theme screen",
    icon: Palette,
    tint: true,
  },
  {
    file: "sync.png",
    title: "Network sync",
    body: "Play on mobile and desktop, in sync over your local network.",
    alt: "libremusic sync playback across mobile and desktop",
    icon: Devices,
  },
];

const ALSO = [
  { label: "Offline cache", icon: ArrowsClockwise },
  { label: "Lyrics translation", icon: Translate },
  { label: "No ads", icon: Prohibit },
  { label: "And many more", icon: DotsThree },
];

function hasAsset(file: string) {
  return existsSync(join(process.cwd(), "public", "features", file));
}

export function Features() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20 lg:py-28">
      <motion.h2
        {...reveal}
        className="motion max-w-[22ch] text-3xl font-medium tracking-tight sm:text-4xl"
      >
        Features
      </motion.h2>
      <motion.p {...reveal} className="motion max-w-[52ch] text-muted">
        with screenshots.
      </motion.p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROOF.map(({ file, title, body, alt, icon: Icon, tint }) => (
          <motion.article
            key={file}
            {...reveal}
            className={`motion flex flex-col rounded-lg border border-line p-6 transition-colors duration-300 hover:border-line-strong ${
              tint ? "bg-tint" : "bg-surface"
            }`}
          >
            <div className="overflow-hidden rounded-md border border-line bg-canvas">
              {hasAsset(file) ? (
                // next/image gains nothing on raw public assets in static export
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`${BASE}/features/${file}`}
                  alt={alt}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="hatch grid aspect-[16/10] place-items-center"
                >
                  <Icon
                    size={28}
                    weight="bold"
                    className={tint ? "text-tint-ink" : "text-muted"}
                  />
                </div>
              )}
            </div>
            <div className="mt-5 flex items-start gap-3">
              <Icon
                size={22}
                weight="bold"
                className={
                  tint
                    ? "mt-[4px] shrink-0 text-ink"
                    : "mt-[4px] shrink-0 text-ink"
                }
              />
              <div>
                <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-2 text-muted">{body}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        {...reveal}
        className="motion mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6"
      >
        <h3 className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
          Also included
        </h3>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          {ALSO.map(({ label, icon: Icon }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon size={16} weight="bold" className="text-ink" />
              {label}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
