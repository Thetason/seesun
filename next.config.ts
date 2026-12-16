import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['@prisma/client', 'bcryptjs'],
  async redirects() {
    return [
      {
        // Per-video links for YouTube descriptions and pinned comments
        source: "/go/:videoId([A-Za-z0-9_-]{11})",
        destination: "/?utm_source=youtube&utm_medium=video&utm_campaign=:videoId",
        permanent: false,
      },
      {
        source: "/분당보컬레슨",
        destination: "/bundang-vocal-lesson",
        permanent: true,
      },
      {
        // Legacy 15-week landings superseded by Compression 15
        source: "/highend15",
        destination: "https://compression15.seesunmusic.com",
        permanent: true,
      },
      {
        source: "/reserve",
        destination: "https://compression15.seesunmusic.com",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
