import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Rewritten into from localfirstwebdesign.com's own Vercel project; without an
  // absolute assetPrefix, _next/static chunks and self-hosted fonts resolve
  // against the proxying domain instead of this project's and 404.
  assetPrefix:
    process.env.NODE_ENV === "production"
      ? "https://local-first-web-design-questionnair.vercel.app"
      : undefined,
  async redirects() {
    return [
      {
        source: "/",
        destination: "/questionnaire",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
