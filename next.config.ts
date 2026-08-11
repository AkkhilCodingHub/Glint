import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
    ],
    localPatterns: [
      {
        pathname: '/api/media',
      },
      {
        pathname: '/catalog/**',
      },
    ],
  },

  compress: true,

  outputFileTracingRoot: process.cwd(),

  reactStrictMode: true,
  productionBrowserSourceMaps: false,

  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  experimental: {
    optimizePackageImports: ["jspdf", "jspdf-autotable", "lucide-react", "framer-motion"],
  },

  webpack(config, { dev }) {
    if (dev) {
      config.cache = {
        type: "filesystem",
        cacheDirectory: path.resolve(".next/cache/webpack"),
        buildDependencies: {
          config: [path.resolve("next.config.ts")],
        },
        compression: "gzip",
      };
    }
    return config;
  },
};

export default nextConfig;
