import type { NextConfig } from "next";

// The whole site is exported as plain static files (the `out/` folder) at build time.
// That keeps hosting simple and cheap: Vercel serves it as static files.
// Redirects and headers live in vercel.json (static export ignores them here).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
