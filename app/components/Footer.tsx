import { GithubLogo } from "@phosphor-icons/react/dist/ssr";
import * as motion from "motion/react-client";

import { reveal } from "../lib/motion";
import { REPO_URL } from "../lib/site";

const CREDITS = [
  { label: "ViTune", href: "https://github.com/bartoostveen/ViTune" },
  { label: "ViMusic", href: "https://github.com/vfsfitvnm/ViMusic" },
  {
    label: "YouTube-Internal-Clients",
    href: "https://github.com/zerodytrash/YouTube-Internal-Clients",
  },
  { label: "ionicons", href: "https://github.com/ionic-team/ionicons" },
  { label: "Chaquopy", href: "https://github.com/chaquopy/chaquopy" },
  { label: "Kotlin", href: "https://github.com/jetbrains/kotlin" },
];

const CREDIT_LINK =
  "underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink";

export function Footer() {
  return (
    <motion.footer
      {...reveal}
      className="motion mt-auto border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-10 lg:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            <span className="text-ink">libremusic</span>
            <span className="text-muted"> · Open source, GPL-3.0</span>
          </p>
          <a
            href={REPO_URL}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <GithubLogo size={16} weight="bold" />
            GitHub
          </a>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted">
          Credits:{" "}
          {CREDITS.map(({ label, href }, i) => (
            <span key={label}>
              {i > 0 && ", "}
              <a href={href} className={CREDIT_LINK}>
                {label}
              </a>
            </span>
          ))}
        </p>

        <p className="mt-8 max-w-[62ch] text-xs leading-relaxed text-muted">
          libremusic is based on{" "}
          <a
            href="https://github.com/bartoostveen/ViTune"
            className={CREDIT_LINK}
          >
            ViTune
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/vfsfitvnm/ViMusic"
            className={CREDIT_LINK}
          >
            ViMusic
          </a>
          . This project and its contents are not affiliated with, funded,
          authorized, endorsed by, or in any way associated with YouTube,
          Google LLC or any of its affiliates and subsidiaries. Any trademark,
          service mark, trade name, or other intellectual property rights used
          in this project are owned by the respective owners.
        </p>
      </div>
    </motion.footer>
  );
}
