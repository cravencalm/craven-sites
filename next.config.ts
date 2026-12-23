import type { NextConfig } from "next";

const PRIMARY_ORIGIN = "https://cravensites.com";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Mirror cravensites.co.uk -> cravensites.com (301 Permanent Redirect preserving path & query)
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
      // Canonicalize www.cravensites.com -> cravensites.com
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.cravensites.com",
          },
        ],
        destination: `${PRIMARY_ORIGIN}/:path*`,
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
