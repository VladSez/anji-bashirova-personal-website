import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF is ~20-30% smaller than WebP for illustrations; falls back to WebP.
    formats: ["image/avif", "image/webp"],
    // Portfolio images are immutable; cache optimized variants for 31 days.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        // Videos, posters and OG images served straight from /public.
        source: "/:path*\\.(mp4|jpg|jpeg|png|webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
