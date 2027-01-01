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

// Subdomains served by this same app. Each maps a public path on its host to an
// app route (investment.aarkledger.com/ -> /investment). Every other page path
// on those hosts redirects to the main site, so no page is served on two hosts.
// Build assets, icons, share images and robots.txt are served on all of them.
const SUBSITES = [
  { host: "investment.aarkledger.com", pages: [["/", "/investment"]] },
  // "/" forwards to the only region for now; temporary, so a hub can replace it later.
  { host: "compliance.aarkledger.com", pages: [["/metro-cebu", "/compliance/metro-cebu"]], home: "/metro-cebu" },
];
const ASSETS = "_next/|favicon\\.ico$|site-icon|icon|apple-icon|opengraph-image|twitter-image|robots\\.txt$";
const onHost = (host) => [{ type: "host", value: host }];
const escape = (path) => path.slice(1).replace(/[-/]/g, "\\$&");

const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return SUBSITES.flatMap(({ host, pages, home }) => {
      const has = onHost(host);
      const keep = pages.filter(([pub]) => pub !== "/").map(([pub]) => `${escape(pub)}$`);
      return [
        ...(home ? [{ source: "/", has, destination: home, permanent: false }] : []),
        // The internal route itself, e.g. /investment, goes to its public path.
        ...pages.map(([pub, route]) => ({ source: route, has, destination: pub, permanent: true })),
        {
          source: `/:path((?!${[ASSETS, ...keep].join("|")}).+)`,
          has,
          destination: "https://aarkledger.com/:path",
          permanent: true,
        },
      ];
    });
  },
  async rewrites() {
    // beforeFiles: checked before app routes, so "/" maps here rather than to the home page.
    return {
      beforeFiles: SUBSITES.flatMap(({ host, pages }) =>
        pages.map(([pub, route]) => ({ source: pub, has: onHost(host), destination: route })),
      ),
    };
  },
};

module.exports = nextConfig;
