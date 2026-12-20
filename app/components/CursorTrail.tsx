"use client";

import { useEffect, useRef } from "react";

// music glyphs spawn along pointer travel
// base path prefix for public files
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const GLYPHS = [
  `${BASE}/notes/clef-treble.svg`,
  `${BASE}/notes/music-2.svg`,
  `${BASE}/notes/music-3.svg`,
  `${BASE}/notes/music-4.svg`,
  `${BASE}/notes/music.svg`,
  `${BASE}/notes/audio-waveform.svg`,
  `${BASE}/notes/clef-alto.svg`,
  `${BASE}/notes/clef-bass.svg`,
  `${BASE}/notes/list-music.svg`,
];

// pixel gap between spawns
const GAP = 100;
const SIZE = 22;
const DUR = 1000;

const POP = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const FALL = "cubic-bezier(0.36, 0, 0.66, -0.56)";

export function CursorTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // pointer devices only, respect reduced motion
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pool = Array.from(root.children) as HTMLElement[];
    const mouse = { x: 0, y: 0 };
    const last = { x: 0, y: 0 };
    let index = 0;
    let raf = 0;

    const spawn = () => {
      const el = pool[index % pool.length];
      index++;

      // cancel resets to base opacity-0
      for (const a of el.getAnimations()) a.cancel();

      // static transform centres glyph on pointer
      el.style.left = `${mouse.x}px`;
      el.style.top = `${mouse.y}px`;

      const spin = Math.random() * 720 - 360;

      el.animate(
        [
          { opacity: 0, scale: 0, offset: 0 },
          { opacity: 1, scale: 1, offset: 0.18 },
          { opacity: 1, scale: 1, offset: 0.7 },
          { opacity: 0, scale: 1, offset: 1 },
        ],
        { duration: DUR, easing: POP, fill: "forwards" },
      );

      el.animate([{ rotate: "0deg" }, { rotate: `${spin}deg` }], {
        duration: DUR,
        easing: "linear",
        fill: "forwards",
      });

      el.animate([{ translate: "0px 0px" }, { translate: "0px 120vh" }], {
        duration: DUR,
        easing: FALL,
        fill: "forwards",
      });
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const tick = () => {
      if (Math.hypot(last.x - mouse.x, last.y - mouse.y) > GAP) {
        spawn();
        last.x = mouse.x;
        last.y = mouse.y;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      for (const el of pool) for (const a of el.getAnimations()) a.cancel();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden text-ink"
    >
      {GLYPHS.map((src) => (
        // mask so glyph follows currentColor
        <div
          key={src}
          className="absolute top-0 left-0 opacity-0"
          style={{
            width: SIZE,
            height: SIZE,
            transform: "translate(-50%, -50%)",
            WebkitMaskImage: `url(${src})`,
            maskImage: `url(${src})`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            backgroundColor: "currentColor",
          }}
        />
      ))}
    </div>
  );
}
