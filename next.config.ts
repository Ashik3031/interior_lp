import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/landingpage",

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 430, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 96, 128, 256, 384, 512],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;