import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    catalog: { stale: 30, revalidate: 60, expire: 3600 },
    featured: { stale: 60, revalidate: 300, expire: 86400 },
  },
};

export default nextConfig;
