import type { NextConfig } from "next";

const EXPORT = process.env.NEXT_PUBLIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(EXPORT
    ? { output: "export" as const, basePath: "/teslapromosales-clone", trailingSlash: true }
    : {}),
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
