// live Vercel default, override with NEXT_PUBLIC_SITE_URL for a custom domain(maybe in the future)
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://libremusic-web.vercel.app"
).replace(/\/$/, "");
