import type { NextConfig } from "next";
import { ALLOWED_IMAGE_HOSTS } from "./src/lib/images";

const securityHeaders = [
  // Browsers that still read this header get extra clickjacking protection;
  // frame-ancestors below is the modern equivalent.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    // 'unsafe-inline' for script/style is needed because Next.js injects an
    // inline hydration payload and Tailwind utilities rely on inline
    // styles for some components; everything else is locked to same-origin.
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // DATABASE_URL points pg at certs/ via sslrootcert. Nothing imports that
  // file, so without this it is left out of the serverless bundle and every
  // database connection on Vercel fails before it starts.
  outputFileTracingIncludes: {
    "/**": ["./certs/**"],
  },
  images: {
    remotePatterns: [
      ...ALLOWED_IMAGE_HOSTS.map((host) => ({
        protocol: "https" as const,
        hostname: host.wildcard ? `**.${host.hostname}` : host.hostname,
      })),
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
