import SiteFooter from "../../components/SiteFooter";
import { LOGO_SRC } from "../../components/brand";

const EMAIL = "louie@aarkledger.com";
const CORP_EMAIL = "corporate@aarkledger.com";
const PHONE = "+63 928 285 7646";
const PHONE_TEL = "+639282857646";
const LINKEDIN = "https://www.linkedin.com/company/aarkledger-accounting/";
const MAIN = "https://aarkledger.com";

const URL = "https://compliance.aarkledger.com/metro-cebu";

const TITLE = "Metro Cebu Compliance | Aarkledger";
const DESCRIPTION =
  "Tax, payroll and corporate compliance for businesses in Cebu City, Mandaue City, Lapu-Lapu City and Talisay City: BIR filings, statutory remittances, SEC filings and business permits, kept current.";
const SHARE_ALT =
  "Aarkledger: the trusted partner for finance systems that scale. Accounting, tax and compliance, FP&A, payroll and ERP.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Aarkledger",
    type: "website",
    // A page-level openGraph replaces the root one, so the share image is named here too.
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: SHARE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/twitter-image.jpg", alt: SHARE_ALT }],
  },
};

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Metro Cebu compliance enquiry")}`;

const CITIES = [
  { code: "01", label: "Cebu City", note: "Highly urbanized city" },
  { code: "02", label: "Mandaue City", note: "Highly urbanized city" },
  { code: "03", label: "Lapu-Lapu City", note: "Highly urbanized city" },
  { code: "04", label: "Talisay City", note: "Component city, Cebu Province" },
];

const WORK = [
  {
    id: "tax",
    code: "01",
    tag: "National tax",
    title: "BIR filings",
    intro:
      "Every return prepared from reconciled books and filed with the Revenue District Office where the business is registered.",
    items: [
      "VAT or percentage tax returns",
      "Withholding tax on compensation and expanded withholding tax",
      "Quarterly and annual income tax returns",
      "Annual inventory list and the attachments that go with the annual return",
      "Books of accounts kept current",
    ],
    outcome: "Returns filed on time, with the numbers behind them ready for any question from the RDO.",
  },
  {
    id: "payroll",
    code: "02",
    tag: "Payroll",
    title: "Payroll and statutory remittances",
    intro: "Payroll runs, statutory contributions and remittances, handled end to end.",
    items: [
      "Payroll computation and payslips",
      "SSS, PhilHealth and Pag-IBIG contributions and remittances",
      "Withholding on compensation and year-end employee tax certificates",
      "Records kept ready for employee and agency queries",
    ],
    outcome: "Employees paid correctly and every agency remitted on schedule.",
  },
  {
    id: "corporate",
    code: "03",
    tag: "Corporate and local",
    title: "SEC filings and business permits",
    intro:
      "Business registration and the statutory filings that keep the company in good standing, nationally and with City Hall.",
    items: [
      "Business registration for new entities",
      "Annual SEC filings: General Information Sheet and audited financial statements",
      "Business permit renewal and local business tax with the city",
      "Coordination with legal counsel where a filing needs it",
    ],
    outcome: "A company in good standing with the SEC and the city it operates in.",
  },
  {
    id: "calendar",
    code: "04",
    tag: "Deadlines",
    title: "Tracked against Cebu's calendar",
    intro:
      "Cebu has local non-working days that the national calendar does not. Deadlines are tracked against both, and a local holiday is confirmed with the RDO before any filing relies on it.",
    items: [
      "National deadlines adjusted for weekends and holidays",
      "Cebu City and Cebu Province local special days flagged",
      "Monthly, quarterly and annual filings planned ahead, not on the last day",
    ],
    outcome: "No filing left to the deadline, and no penalty for a holiday that did not apply.",
  },
];

const TERMS = [
  ["Scoped and signed", "Every engagement has a defined scope, set out in a signed contract before work starts."],
  ["Monthly or one-off", "Ongoing compliance runs month by month. Catch-up work and permit renewals can run as projects."],
  ["Project billing", "Project engagements are billed 50% upfront and 50% on completion."],
];

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function MetroCebuCompliancePage() {
  return (
    <div className="ak-inv">
      <a className="ak-skip" href="#work">
        Skip to content
      </a>

      <header className="ak-legal-band ak-dark ak-inv-band">
        <div className="ak-shell">
          <div className="ak-legal-bar">
            <a href={MAIN} className="ak-legal-logo" aria-label="Aarkledger home">
              <img className="brand-logo" src={LOGO_SRC} alt="Aarkledger" />
            </a>
            <a href={MAIN} className="ak-tlink ak-legal-back">
              <span className="ak-link">Main site</span>
              <ArrowRight />
            </a>
          </div>

          <div className="ak-inv-hero">
            <p className="ak-eyebrow">Aarkledger · Metro Cebu compliance</p>
            <h1 className="ak-h1 ak-inv-h1">Compliance kept current, from the BIR to City Hall.</h1>
            <p className="ak-lead ak-inv-lead">
              Tax, payroll and corporate compliance for businesses in Cebu City, Mandaue City, Lapu-Lapu City and
              Talisay City. Aarkledger files from reconciled books, remits on schedule and tracks every deadline, so
              nothing is left to the last day.
            </p>
            <div className="ak-inv-ctas">
              <a href={MAILTO} className="ak-btn ak-btn--signal">
                Talk to an operator <ArrowRight />
              </a>
              <a href="#work" className="ak-tlink">
                <span className="ak-link">See the work</span>
              </a>
            </div>
            <ul className="ak-inv-facts">
              <li>BIR, SSS, PhilHealth, Pag-IBIG, SEC and City Hall</li>
              <li>Start-ups, SMEs and large-scale enterprises</li>
              <li>Books, filings and payroll handled by one team</li>
            </ul>
          </div>

          <ol className="ak-inv-stages" aria-label="Cities covered">
            {CITIES.map((s) => (
              <li key={s.code} className="ak-inv-stage">
                <span className="ak-inv-stage-code">{s.code}</span>
                <span className="ak-inv-stage-label">{s.label}</span>
                <span className="ak-inv-stage-note">{s.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <main id="work" className="ak-inv-main ak-light ak-paper" tabIndex={-1}>
        <div className="ak-shell">
          {WORK.map((w) => (
            <section key={w.id} id={w.id} className="ak-inv-work" aria-labelledby={`h-${w.id}`}>
              <div className="ak-rule">
                <span className="ak-eyebrow">
                  {w.code} · {w.tag}
                </span>
              </div>
              <div className="ak-inv-work-grid">
                <div>
                  <h2 id={`h-${w.id}`} className="ak-h2">
                    {w.title}
                  </h2>
                  <p className="ak-body ak-inv-intro">{w.intro}</p>
                </div>
                <div>
                  <ul className="ak-inv-list">
                    {w.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="ak-inv-outcome">{w.outcome}</p>
                </div>
              </div>
            </section>
          ))}

          <section className="ak-inv-work" aria-labelledby="h-terms">
            <div className="ak-rule">
              <span className="ak-eyebrow">05 · How engagements work</span>
            </div>
            <h2 id="h-terms" className="ak-sr">
              How engagements work
            </h2>
            <dl className="ak-inv-terms">
              {TERMS.map(([t, d]) => (
                <div key={t} className="ak-inv-term">
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      <section className="ak-inv-contact ak-dark" aria-labelledby="h-contact">
        <div className="ak-shell">
          <div className="ak-rule">
            <span className="ak-eyebrow">06 · Start here</span>
          </div>
          <h2 id="h-contact" className="ak-h2">
            Hand over the filings.
          </h2>
          <p className="ak-lead ak-inv-lead">
            Share the city, what the business files today and anything overdue. A partner replies to arrange a first
            conversation.
          </p>
          <div className="ak-inv-ctas">
            <a href={MAILTO} className="ak-btn ak-btn--signal">
              Email {EMAIL} <ArrowRight />
            </a>
            <a href={`tel:${PHONE_TEL}`} className="ak-tlink">
              <span className="ak-link">{PHONE}</span>
            </a>
            <a href={`${MAIN}/deadlines`} className="ak-tlink">
              <span className="ak-link">Free tax calendar</span>
            </a>
          </div>
          <p className="ak-inv-micro">
            Opens your email app. Nothing is stored on this website. How what you send is handled:{" "}
            <a href={`${MAIN}/privacy`}>Privacy Notice</a>.
          </p>
        </div>
      </section>

      <SiteFooter
        logoSrc={LOGO_SRC}
        email={EMAIL}
        corpEmail={CORP_EMAIL}
        phone={PHONE}
        phoneTel={PHONE_TEL}
        linkedin={LINKEDIN}
        basePath={`${MAIN}/`}
      />
    </div>
  );
}
