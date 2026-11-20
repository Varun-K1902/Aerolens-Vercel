import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Allow phones/tablets on the local network to load dev assets (dev only).
  allowedDevOrigins: ["192.168.1.4", "192.168.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 85],
  },
  async headers() {
    return [
      {
        // Media files are content-addressed by name; cache them hard.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
