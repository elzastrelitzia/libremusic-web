import {
  ArrowsClockwise,
  Car,
  Palette,
  Prohibit,
  TextT,
  Translate,
  Waveform,
} from "@phosphor-icons/react/dist/ssr";

export function Features() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20 lg:py-28">
      <h2 className="max-w-[22ch] text-3xl font-medium tracking-tight sm:text-4xl">
        What it does
      </h2>
      <p className="mt-4 max-w-[52ch] text-muted">
        Everything below ships in the current release. The full list lives
        in the project README.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="col-span-1 flex flex-col justify-center rounded-lg border border-line bg-surface p-6 sm:col-span-2 sm:p-8 lg:col-span-4">
          <TextT size={22} weight="bold" className="text-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Synchronized lyrics
          </h3>
          <p className="mt-2 max-w-[46ch] text-muted">
            Fetch, read, and edit lyrics. Synced lines follow the track.
          </p>
        </div>

        <div className="col-span-1 flex flex-col justify-center rounded-lg border border-line bg-tint p-6 sm:col-span-2 lg:col-span-2">
          <Palette size={22} weight="bold" className="text-tint-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Material You themes
          </h3>
          <p className="mt-2 text-muted">
            Dynamic color pulled from your wallpaper, on your terms.
          </p>
        </div>

        <div className="hatch col-span-1 flex flex-col justify-center rounded-lg border border-line p-6 sm:col-span-1 lg:col-span-2">
          <Waveform size={22} weight="bold" className="text-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Audio normalization
          </h3>
          <p className="mt-2 text-muted">
            Even volume across every track, quiet or loud.
          </p>
        </div>

        <div className="col-span-1 flex flex-col justify-center rounded-lg border border-line p-6 sm:col-span-1 lg:col-span-2">
          <ArrowsClockwise size={22} weight="bold" className="text-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Offline cache
          </h3>
          <p className="mt-2 text-muted">
            Save a song once, then play it with no connection at all.
          </p>
        </div>

        <div className="col-span-1 flex flex-col justify-center rounded-lg border border-line p-6 sm:col-span-1 lg:col-span-2">
          <Car size={22} weight="bold" className="text-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Android Auto
          </h3>
          <p className="mt-2 text-muted">
            Take the library on the drive, hands on the wheel.
          </p>
        </div>

        {/* wide cell uses row layout */}
        <div className="col-span-1 flex flex-col justify-center gap-x-6 gap-y-3 rounded-lg border border-line bg-surface p-6 sm:col-span-2 sm:flex-row sm:items-center sm:p-8 lg:col-span-4">
          <Prohibit size={22} weight="bold" className="shrink-0 text-ink" />
          <div>
            <h3 className="text-xl font-medium tracking-tight">No ads</h3>
            <p className="mt-2 max-w-[52ch] text-muted">
              Nothing between you and the track.
            </p>
          </div>
        </div>

        <div className="col-span-1 flex flex-col justify-center rounded-lg border border-line p-6 sm:col-span-1 lg:col-span-2">
          <Translate size={22} weight="bold" className="text-ink" />
          <h3 className="mt-4 text-xl font-medium tracking-tight">
            Lyrics translation
          </h3>
          <p className="mt-2 text-muted">
            Read the lyrics in another language.
          </p>
        </div>
      </div>
    </section>
  );
}
