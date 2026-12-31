import type { Release } from "../lib/release";
import { ReleaseCard } from "./ReleaseCard";

export function Download({ release }: { release: Release | null }) {
  return (
    <section
      id="download"
      className="scroll-mt-20 border-t border-line bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5">
        <h2 className="max-w-[18ch] text-3xl font-medium tracking-tight sm:text-4xl">
          Download
        </h2>
        <p className="italic max-w-[52ch] text-muted">
          Builds are published straight to the project&apos;s GitHub
          releases.
        </p>

        <ReleaseCard initial={release} />
      </div>
    </section>
  );
}
