import type { NextConfig } from "next";
import path from "node:path";

/**
 * Old marketing hostnames, still attached to this Vercel project so old links and search results keep
 * working. Every request on them gets a permanent (308) redirect to the same path on the new site
 * (owner decision 2026-12-02: learnwithalphonso.com is the main domain, this site is get.).
 */
const OLD_HOSTS = ["discover.alphonsoecosystem.app"];
const NEW_SITE = "https://get.learnwithalphonso.com";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(import.meta.dirname),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${NEW_SITE}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
