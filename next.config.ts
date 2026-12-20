import type { NextConfig } from "next";

// subpath base path; empty on Vercel
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // static export freezes build-time data
  output: "export",

  basePath,

  // expose base path to client code
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
