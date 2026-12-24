import type { NextConfig } from "next";

/**
 * Browser hardening, sent with every response.
 * - frame-ancestors / X-Frame-Options: nobody can embed the site in a frame (clickjacking).
 * - nosniff, Referrer-Policy, Permissions-Policy: stop type-guessing, limit what leaks to other
 *   sites, switch off powerful browser features the site never uses.
 * - HSTS: browsers stay on HTTPS (ignored on http://localhost).
 * - A partial CSP (no script-src): Next.js needs inline scripts, so only the safe directives are set.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
