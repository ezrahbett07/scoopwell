import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Turbopack segfaults (0xC0000005) on the primary dev machine; webpack is
  // the reliable path here.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;