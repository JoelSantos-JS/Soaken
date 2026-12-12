import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/guia", destination: "/guia/index.html" }];
  },
  async headers() {
    return [{
      source: "/",
      headers: [{ key: "Vary", value: "X-Vercel-IP-Country, Accept-Language" }, { key: "Cache-Control", value: "private, no-store" }],
    }, {
      source: "/soaken-vitrine/:file(index\\.html|en\\.html)",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
};

export default nextConfig;
