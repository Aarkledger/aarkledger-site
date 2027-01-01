import DeadlinesCalendar from "./DeadlinesCalendar";
import { manilaToday } from "./lib/dates.mjs";

// Re-render at least hourly so the server HTML's "next deadline" stays current;
// the browser recomputes it from the visitor's clock (in Manila time) on load.
export const revalidate = 3600;

const TITLE = "Philippine Compliance Calendar | Aarkledger";
const DESCRIPTION =
  "Key recurring BIR and SEC filing deadlines for calendar-year taxpayers in the Philippines, month by month, with the next deadline and the working day each due date moves to after weekends and holidays.";
const URL = "https://aarkledger.com/deadlines";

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

export default function Page() {
  return <DeadlinesCalendar initialToday={manilaToday()} />;
}
