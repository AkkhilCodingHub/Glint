import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
    localPatterns: [
      {
        pathname: '/api/media',
        search: '?*',
      },
      {
        pathname: '/api/media',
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
