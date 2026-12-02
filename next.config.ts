import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/soaken-vitrine/index.html" }],
      afterFiles: [{ source: "/guia", destination: "/guia/index.html" }],
      fallback: [],
    };
  },
  async headers() {
    return [{
      source: "/soaken-vitrine/index.html",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
};

export default nextConfig;
