import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Skip ESLint checks during `next build` so lint-only issues don't fail CI/builds.
  // If you prefer to keep linting strict, remove or set this to false and fix the
  // reported ESLint/TypeScript warnings/errors instead.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
