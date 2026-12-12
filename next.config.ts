import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/guia/index.html", destination: "/guia", permanent: false },
      { source: "/soaken-vitrine/index.html", destination: "/", permanent: false },
      { source: "/soaken-vitrine/en.html", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [{
      source: "/:page(changelog)?",
      headers: [{ key: "Vary", value: "X-Vercel-IP-Country" }, { key: "Cache-Control", value: "private, no-store" }],
    }, {
      source: "/soaken-vitrine/:file(index\\.html|en\\.html)",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }];
  },
};

export default nextConfig;
