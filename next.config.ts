import type { NextConfig } from "next";

// Fully static site: served from Netlify's CDN edge, no serverless cold starts.
// Images are pre-sized WebP in /public/img, so runtime optimization is not needed.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
