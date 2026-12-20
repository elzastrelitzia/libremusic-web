import type { Screenshot } from "../lib/release";
import { ScreenshotGallery } from "./ScreenshotGallery";

export function Gallery({ shots }: { shots: Screenshot[] | null }) {
  if (!shots) return null;

  return (
    <section
      id="screenshots"
      className="scroll-mt-20 border-y border-line bg-surface-2 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5">
        <h2 className="max-w-[20ch] text-3xl font-medium tracking-tight sm:text-4xl">
          Screenshots
        </h2>
        <p className="mt-4 max-w-[52ch] text-muted">
          {shots.length === 1
            ? "One screen from the current release."
            : `${shots.length} screens, newest release first.`}
        </p>
      </div>

      <ScreenshotGallery shots={shots} />
    </section>
  );
}
