import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
