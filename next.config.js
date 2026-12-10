/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";
// Cloudflare Turnstile (bot check on forms) is allowed only when it is configured.
const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? " https://challenges.cloudflare.com" : "";

// Content Security Policy: only this site's own scripts, styles, fonts and images can load.
// 'unsafe-inline' is needed for the scripts Next.js inlines into static pages.
const csp = (frameAncestors) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${turnstile}${isDev ? " 'unsafe-eval'" : ""}`,
  `frame-src 'self'${turnstile}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp("'none'") },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The site does not use next/image, so the built-in image endpoint (/_next/image) is switched
  // off. It has had several security advisories and should not be reachable when unused.
  images: { unoptimized: true },
  // Stop `next dev` from creating an AGENTS.md file in the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The sample school website is shown inside a frame on /schools, so only this site may frame it.
      // (When two rules set the same header, the later rule wins.)
      {
        source: "/schools/sample",
        headers: [
          { key: "Content-Security-Policy", value: csp("'self'") },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
