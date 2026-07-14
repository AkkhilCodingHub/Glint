import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Sharp: serve AVIF/WebP automatically, long-lived CDN caching
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
  },

  // Compress all HTTP responses (gzip / brotli)
  compress: true,

  // Silence the multiple-lockfiles warning
  outputFileTracingRoot: process.cwd(),

  // React Strict Mode for catching lifecycle/rendering bugs
  reactStrictMode: true,

  // Strip console.logs in production (except errors and warnings)
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // Experimental
  experimental: {
    // Pre-bundle heavy deps to reduce per-request module parsing time
    optimizePackageImports: ["jspdf", "jspdf-autotable"],
  },

  // ─── Webpack persistent filesystem cache ───────────────────────────────────
  // Caches compiled modules to disk across restarts. After the first cold build
  // subsequent starts (and most incremental rebuilds) skip re-parsing unchanged
  // modules entirely — typically 3-10× faster after the first run.
  webpack(config, { dev }) {
    if (dev) {
      config.cache = {
        type: "filesystem",
        cacheDirectory: path.resolve(".next/cache/webpack"),
        buildDependencies: {
          // Invalidate the cache whenever next.config.ts changes
          config: [path.resolve("next.config.ts")],
        },
        compression: "gzip",
      };
    }
    return config;
  },
};

export default nextConfig;
