import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const keycloakUrl = process.env.KEYCLOAK_ISSUER
  ? new URL(process.env.KEYCLOAK_ISSUER).origin
  : "http://localhost:8180";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // HSTS: enforce HTTPS for 1 year + subdomains (production only — Vercel handles SSL)
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Vercel Analytics (va.vercel-scripts.com) + Next.js inline scripts
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://avatars.githubusercontent.com https://opengraph.githubassets.com",
      "font-src 'self'",
      // Vercel Analytics vitals endpoint + Keycloak OIDC + existing APIs
      `connect-src 'self' https://api.github.com https://api.resend.com https://vitals.vercel-insights.com ${keycloakUrl}`,
      // Keycloak login page is loaded in a redirect (not iframe), but allow frame-src for account console
      `frame-src 'self' ${keycloakUrl}`,
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "opengraph.githubassets.com" },
    ],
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

export default withBundleAnalyzer(nextConfig);
