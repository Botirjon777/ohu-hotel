import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.105", "192.168.0.41"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "flagcdn.com" },
    ],
  },
  async redirects() {
    return [
      // www → non-www (canonical domain)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.safirhotel.uz" }],
        destination: "https://safirhotel.uz/:path*",
        permanent: true,
      },
      { source: "/uz-latn-uz", destination: "/", permanent: true },
      { source: "/uz-latn-uz/:path*", destination: "/:path*", permanent: true },
      { source: "/ru-ru", destination: "/", permanent: true },
      { source: "/ru-ru/:path*", destination: "/:path*", permanent: true },
      { source: "/en-gb", destination: "/", permanent: true },
      { source: "/en-gb/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
