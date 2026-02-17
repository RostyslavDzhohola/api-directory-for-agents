import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // This sandbox often has a low process/thread quota.
    // Limiting CPUs prevents Next from spawning dozens of workers during build.
    cpus: 2,
  },
};

export default nextConfig;
