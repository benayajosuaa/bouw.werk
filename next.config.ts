import type { NextConfig } from "next";

import { indexable, developmentIndexable } from "./src/config/site";

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    return indexable
      ? developmentIndexable
        ? []
        : [
            {
              source: "/project-development",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
      : [
          {
            source: "/:path*",
            headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
          },
        ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
