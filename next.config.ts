import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['pc.tailc1e3a1.ts.net'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
