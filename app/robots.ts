import type { MetadataRoute } from "next";

import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

// crawlers only read robots.txt at origin root, so ignored on the Pages subpath
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
