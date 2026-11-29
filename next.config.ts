import type { NextConfig } from "next";

// The whole site is exported as plain static files (the `out/` folder) at build time.
// That keeps hosting simple and cheap: Render serves it as a Static Site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
