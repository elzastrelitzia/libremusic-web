"use client";

import { useRef, useState } from "react";

import type { Screenshot } from "../lib/release";

/** marquee on desktop, snap carousel on mobile, one shared lightbox */
export function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  const show = (s: Screenshot) => {
    setSrc(s.src);
    ref.current?.showModal();
  };

  return (
    <>
      {/* duplicated for the marquee loop; second copy hidden on mobile */}
      <div className="marquee mt-12 snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-width:none] sm:snap-none sm:overflow-hidden [&::-webkit-scrollbar]:hidden">
        {/* 80vw card + 10vw padding = one viewport, so snap-center centres each image */}
        <ul className="marquee-track flex w-max items-start gap-5 px-[10vw] sm:px-0">
          {[...shots, ...shots].map((shot, i) => (
            <li
              key={`${shot.src}-${i}`}
              aria-hidden={i >= shots.length || undefined}
              className={`snap-center sm:snap-none ${i >= shots.length ? "hidden sm:block" : ""}`}
            >
              <button
                type="button"
                onClick={() => show(shot)}
                tabIndex={i >= shots.length ? -1 : undefined}
                aria-label={`Enlarge libremusic app screen ${(i % shots.length) + 1} of ${shots.length}`}
                className="r-panel block w-[80vw] cursor-zoom-in border border-line bg-canvas p-2 transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] sm:w-[232px]"
              >
                {/* fixed box so cards match height despite aspect differences */}
                <span className="block aspect-[400/860] overflow-hidden rounded-[4px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt=""
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* no position utility; UA modal is fixed and w-fit centres the image */}
      <dialog
        ref={ref}
        onClose={() => setSrc(null)}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="r-panel m-auto w-fit max-w-[calc(100vw-2.5rem)] border border-line bg-canvas p-3 text-ink backdrop:bg-black/50"
      >

        {src && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="max-h-[90dvh] w-auto rounded-[4px]"
            />
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-canvas/90 text-xl leading-none text-ink transition-colors hover:border-ink"
            >
              ×
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
