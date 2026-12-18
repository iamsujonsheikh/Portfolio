import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Only allow the image hosts this site actually uses.
    // (Wildcard "**" lets anyone use your Vercel image optimizer as a free proxy.)
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co.com" }],
  },

  async redirects() {
    return [
      // These used to be separate pages; they are now sections of the home page.
      ...[
        ["experience", "experience"],
        ["skills", "expertise"],
        ["contact", "contact"],
      ].map(([path, section]) => ({
        source: `/${path}`,
        destination: `/#${section}`,
        permanent: true,
      })),
      // The project archive and case studies were removed; send old links home.
      { source: "/projects/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
