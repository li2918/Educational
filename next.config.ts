import type { NextConfig } from "next";

// When building for GitHub Pages (CI sets GITHUB_PAGES=true) the site is served
// from https://<user>.github.io/Educational/, so it needs a base path. Local
// dev/build keep an empty base path.
const repoBase = process.env.GITHUB_PAGES === "true" ? "/Educational" : "";

const nextConfig: NextConfig = {
  output: "export", // emit a fully static site into ./out
  basePath: repoBase,
  assetPrefix: repoBase || undefined,
  trailingSlash: true, // play nicely with static hosting / nested routes
  images: { unoptimized: true }, // no Image Optimization server on Pages
};

export default nextConfig;
