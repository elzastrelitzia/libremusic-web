import type { NextConfig } from "next";

// Where the site is served from. GitHub Pages puts the repo under a subpath, so
// the workflow sets BASE_PATH=/pulse-web. Vercel serves the domain root, so it
// leaves the variable unset and the base path is empty. A hardcoded base path is
// what made the Vercel deploy 404: the app was built for /pulse-web and every
// request to / had no page to serve.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // GitHub Pages serves files, not a Node server, so the app has to be a static
  // export. This also means the revalidate windows in app/lib/release.ts are
  // ignored: release data and screenshots freeze at build time.
  output: "export",

  basePath,

  // Public so client components can build the same prefix for files in /public.
  // basePath rewrites Next's own assets, not hand-written src/href or CSS url(),
  // so those read this instead of hardcoding the slug. One variable feeds both.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
