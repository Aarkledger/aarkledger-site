/** @type {import('next').NextConfig} */

// Content Security Policy, sent in report-only mode first: browsers log what it
// would block (in the console) without blocking anything. Everything the site
// loads is same-origin; inline scripts and styles are Next.js's own hydration
// payload and React style props. Switch the header name to
// "Content-Security-Policy" once the console stays clean in production.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  // Two years. No includeSubDomains/preload: those commit every subdomain to HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

// investment.aarkledger.com is served by this same app: its home page is the
// /investment route. Every other page path on that host redirects to the main
// site, so no page is served on two hosts. Build assets, icons, share images
// and robots.txt are served on both.
const INVESTMENT_HOST = [{ type: "host", value: "investment.aarkledger.com" }];

const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/investment", has: INVESTMENT_HOST, destination: "/", permanent: true },
      {
        source: "/:path((?!_next/|favicon\\.ico$|site-icon|icon|apple-icon|opengraph-image|twitter-image|robots\\.txt$).+)",
        has: INVESTMENT_HOST,
        destination: "https://aarkledger.com/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    // beforeFiles: checked before app routes, so "/" maps here rather than to the home page.
    return { beforeFiles: [{ source: "/", has: INVESTMENT_HOST, destination: "/investment" }] };
  },
};

module.exports = nextConfig;
