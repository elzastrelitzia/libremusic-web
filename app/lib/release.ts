const REPO = "elzastrelitzia/libremusic";
const API = `https://api.github.com/repos/${REPO}/releases/latest`;

export type Release = {
  version: string;
  published: string;
  pageUrl: string;
  apkUrl: string;
  apkSize: number | null;
};

export type Screenshot = {
  src: string;
  width: number;
  height: number;
};

const CONTENTS_API = `https://api.github.com/repos/${REPO}/contents`;

const HEADERS: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN && {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  }),
};

/** intrinsic size only; wrapper locks aspect */
const SHOT_W = 400;
const SHOT_H = 860;

function isImage(name: string) {
  return /\.(png|jpe?g|webp)$/i.test(name);
}

/** newest release screenshots, null if none */
export async function getScreenshots(version?: string): Promise<Screenshot[] | null> {
  const dirs = [
    ...(version ? [`assets/screenshots/${version.replace(/^v/, "")}`] : []),
    "assets/screenshots",
  ];

  const seen = new Set<string>();
  const shots: Screenshot[] = [];

  for (const dir of dirs) {
    try {
      const res = await fetch(`${CONTENTS_API}/${dir}?ref=main`, {
        headers: HEADERS,
      });
      if (!res.ok) continue;

      const entries = (await res.json()) as {
        name: string;
        download_url: string | null;
      }[];

      for (const e of entries.sort((a, b) =>
        a.name.localeCompare(b.name, "en", { numeric: true }),
      )) {
        const src = e.download_url;
        if (!isImage(e.name) || !src || seen.has(src)) continue;
        seen.add(src);
        shots.push({ src, width: SHOT_W, height: SHOT_H });
      }
    } catch {
      // try the next candidate
    }
  }

  return shots.length ? shots : null;
}

type GitHubAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets?: GitHubAsset[];
};

/** latest release, null if unreachable */
export async function getLatestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(API, {
      headers: HEADERS,
    });
    if (!res.ok) return null;

    const data = (await res.json()) as GitHubRelease;
    if (!data.tag_name) return null;

    const apk = data.assets?.find((a) => a.name.toLowerCase().endsWith(".apk"));

    return {
      version: data.tag_name,
      published: data.published_at,
      pageUrl: data.html_url,
      apkUrl: apk?.browser_download_url ?? data.html_url,
      apkSize: apk?.size ?? null,
    };
  } catch {
    return null;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
