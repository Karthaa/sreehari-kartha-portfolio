import type { NextConfig } from "next";

// Static export: the whole site is plain HTML/CSS/JS, deployable to any
// static host (Vercel, Cloudflare Pages, Netlify, GitHub Pages).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
