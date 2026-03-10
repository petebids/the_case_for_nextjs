import type { NextConfig } from "next";

const config: NextConfig = {
  // transpilePackages lets Next.js compile @repo/ui TypeScript source directly.
  // No build step needed for the shared package — just import and go.
  transpilePackages: ["@repo/ui"],
};

export default config;
