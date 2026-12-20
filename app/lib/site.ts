// live default, override via NEXT_PUBLIC_SITE_URL
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://libremusic-web.vercel.app"
).replace(/\/$/, "");

export const REPO_URL = "https://github.com/elzastrelitzia/libremusic";
