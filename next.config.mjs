/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["framer-motion"],
    webpackBuildWorker: false
  }
};

export default nextConfig;
