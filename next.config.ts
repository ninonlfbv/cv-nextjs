import type { NextConfig } from "next";
const repoName = "cv-nextjs";
const nextConfig: NextConfig = {
  /* config options here */
  output : "export",
  images : {
    unoptimized : true,
  },
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
