import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
     domains: ['upload.wikimedia.org'],
    remotePatterns:[
      {
        protocol:"https",
        hostname:"upload.wikimedia.org",
        pathname:"/**/"
      }
    ]
  }
};

export default nextConfig;
