/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // WebP only — AVIF encode is slower on first request and causes visible delay
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: "/facilities",
        destination: "/facilities/portis",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
