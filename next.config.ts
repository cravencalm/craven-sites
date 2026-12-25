import type { NextConfig } from "next";

const PRIMARY_ORIGIN = "https://www.cravensites.com";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Mirror cravensites.co.uk -> cravensites.com (301 Permanent Redirect preserving path & query)
      // Note: www <-> apex canonicalization on cravensites.com is handled directly by Vercel Domains
      // to avoid conflicting with whichever primary domain (apex or www) is chosen in Vercel.
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "cravensites.co.uk",
          },
        ],
        destination: `${PRIMARY_ORIGIN}/:path*`,
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.cravensites.co.uk",
          },
        ],
        destination: `${PRIMARY_ORIGIN}/:path*`,
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
