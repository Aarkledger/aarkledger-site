import DeadlinesCalendar from "./DeadlinesCalendar";

const TITLE = "Philippine Compliance Calendar | Aarkledger";
const DESCRIPTION =
  "Key recurring BIR and SEC filing deadlines for calendar-year taxpayers in the Philippines, month by month, with a note when a statutory due date falls on a weekend.";
const URL = "https://aarkledger.com/deadlines";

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
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Page() {
  return <DeadlinesCalendar />;
}
