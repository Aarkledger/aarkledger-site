import SiteFooter from "../components/SiteFooter";
import { LOGO_SRC } from "../components/brand";

const EMAIL = "louie@aarkledger.com";
const CORP_EMAIL = "corporate@aarkledger.com";
const PHONE = "+63 928 285 7646";
const PHONE_TEL = "+639282857646";
const LINKEDIN = "https://www.linkedin.com/company/aarkledger-accounting/";
const MAIN = "https://aarkledger.com";
const URL = "https://investment.aarkledger.com";

const TITLE = "Investment & PE Advisory | Aarkledger";
const DESCRIPTION =
  "Finance operators for private equity firms, investors and the companies they back across Asia-Pacific: buy-side due diligence, portfolio-company finance and exit readiness.";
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

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Investment & PE advisory enquiry")}`;

const STAGES = [
  { code: "01", label: "Diligence", note: "Before the deal" },
  { code: "02", label: "Close", note: "Hand-over" },
  { code: "03", label: "Hold", note: "Portfolio finance" },
  { code: "04", label: "Exit", note: "Ready for buyers" },
];

const WORK = [
  {
    id: "diligence",
    code: "01",
    tag: "Before the deal",
    title: "Buy-side due diligence",
    intro:
      "Before capital goes in, the reported numbers are tested against their source: bank statements, ledgers and the systems behind them.",
    items: [
      "Revenue and margins traced to bank and ledger",
      "Working capital and cash conversion",
      "Debt-like items and obligations off the books",
      "Tax and compliance exposure: BIR, SEC and payroll remittances",
      "The finance system itself: chart of accounts, ERP set-up and controls",
    ],
    outcome: "A plain findings report: what holds, what doesn't, and what it means for the deal.",
  },
  {
    id: "portfolio",
    code: "02",
    tag: "After the deal",
    title: "Portfolio-company finance",
    intro:
      "The months after closing decide whether the fund gets numbers it can trust. Aarkledger works inside the business to build or stabilize its finance function.",
    items: [
      "Monthly close and reporting packs in the format the fund reads",
      "Budgets, budget-vs-actual and 12-month cash-flow forecasts",
      "ERP implementation or repair on SAP S/4HANA, Oracle NetSuite or Microsoft Dynamics 365 Business Central",
      "Multi-entity consolidation across Asia-Pacific",
      "Compliance kept current: tax filings, payroll and statutory remittances",
    ],
    outcome: "One accountable finance team, answering to the board and the fund every month.",
  },
  {
    id: "exit",
    code: "03",
    tag: "Toward exit",
    title: "Exit readiness",
    intro:
      "Due diligence-ready systems give buyers and investors numbers they can verify, so the sale process tests the business, not the books.",
    items: [
      "Reconciled books and a clean audit trail",
      "Audit preparation support",
      "Financial schedules for the data room",
      "Answers to buyer diligence questions from the team that built the numbers",
    ],
    outcome: "A finance function a buyer can rely on, ready before the process starts.",
  },
];

const TERMS = [
  ["Scoped and signed", "Every engagement has a defined scope, set out in a signed contract before work starts."],
  ["Project or embedded", "Diligence and exit preparation run as projects. Portfolio-company finance can run month by month."],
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

export default function InvestmentPage() {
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
            <p className="ak-eyebrow">Aarkledger · Investment &amp; PE advisory</p>
            <h1 className="ak-h1 ak-inv-h1">Numbers that hold up to an investor&apos;s questions.</h1>
            <p className="ak-lead ak-inv-lead">
              Finance operators for private equity firms, investors and the companies they back across Asia-Pacific.
              Aarkledger tests the numbers before a deal, builds the finance function after it, and gets the business
              ready for the next one.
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
              <li>Led by finance professionals with investment banking and private equity experience</li>
              <li>SAP S/4HANA, Oracle NetSuite and Microsoft Dynamics 365 Business Central</li>
              <li>Start-ups, SMEs and large-scale enterprises across Asia-Pacific</li>
            </ul>
          </div>

          <ol className="ak-inv-stages" aria-label="Across the investment cycle">
            {STAGES.map((s) => (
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
              <span className="ak-eyebrow">04 · How engagements work</span>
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
            <span className="ak-eyebrow">05 · Start here</span>
          </div>
          <h2 id="h-contact" className="ak-h2">
            Bring Aarkledger into the deal.
          </h2>
          <p className="ak-lead ak-inv-lead">
            Share the target, the timeline and what needs testing. A partner replies to arrange a first conversation.
          </p>
          <div className="ak-inv-ctas">
            <a href={MAILTO} className="ak-btn ak-btn--signal">
              Email {EMAIL} <ArrowRight />
            </a>
            <a href={`tel:${PHONE_TEL}`} className="ak-tlink">
              <span className="ak-link">{PHONE}</span>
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
