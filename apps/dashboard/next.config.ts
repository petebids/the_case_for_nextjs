import type { NextConfig } from "next";

const config: NextConfig = {
  // Same config as the marketing app — both consume @repo/ui identically.
  transpilePackages: ["@repo/ui"],
};

export default config;
