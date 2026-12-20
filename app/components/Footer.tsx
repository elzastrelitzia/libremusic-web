import { GithubLogo } from "@phosphor-icons/react/dist/ssr";

import { REPO_URL } from "../lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-[62ch]">
            <p className="text-sm leading-relaxed text-muted">
              libremusic is based on{" "}
              <a
                href="https://github.com/bartoostveen/ViTune"
                className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                ViTune
              </a>{" "}
              and{" "}
              <a
                href="https://github.com/vfsfitvnm/ViMusic"
                className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                ViMusic
              </a>
              . This project and its contents are not affiliated with, funded,
              authorized, endorsed by, or in any way associated with YouTube,
              Google LLC or any of its affiliates and subsidiaries. Any
              trademark, service mark, trade name, or other intellectual
              property rights used in this project are owned by the respective
              owners.
            </p>
          </div>

          <div className="shrink-0">
            <h3 className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
              Built on
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/zerodytrash/YouTube-Internal-Clients"
                  className="text-muted transition-colors hover:text-ink"
                >
                  YouTube-Internal-Clients
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ionic-team/ionicons"
                  className="text-muted transition-colors hover:text-ink"
                >
                  ionicons
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/chaquopy/chaquopy"
                  className="text-muted transition-colors hover:text-ink"
                >
                  Python for Android
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/jetbrains/kotlin"
                  className="text-muted transition-colors hover:text-ink"
                >
                  Kotlin
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Open source, licensed under GPL-3.0.
          </p>
          <a
            href={REPO_URL}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <GithubLogo size={16} weight="bold" />
            elzastrelitzia/libremusic
          </a>
        </div>
      </div>
    </footer>
  );
}
