import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "header", key: "x-vercel-ip-country", value: "BR" }], destination: "/soaken-vitrine/index.html" },
        { source: "/", missing: [{ type: "header", key: "x-vercel-ip-country", value: "BR" }], destination: "/soaken-vitrine/en.html" },
      ],
      afterFiles: [{ source: "/guia", destination: "/guia/index.html" }],
      fallback: [],
    };
  },
  async headers() {
    return [{
      source: "/",
      headers: [{ key: "Vary", value: "X-Vercel-IP-Country" }, { key: "Cache-Control", value: "private, no-store" }],
    }, {
      source: "/soaken-vitrine/:file(index\\.html|en\\.html)",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
};

export default nextConfig;
