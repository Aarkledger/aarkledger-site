const BASE = "https://aarkledger.com";

// Public pages linked from the site. No lastModified: there is no reliable
// per-page edit date to report.
export default function sitemap() {
  return ["", "/deadlines", "/privacy"].map((path) => ({ url: `${BASE}${path}` }));
}
