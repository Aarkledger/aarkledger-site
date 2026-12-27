// The calendar page is a client component, so its search metadata lives here
// and is rendered on the server with the page's own title and canonical URL.
export const metadata = {
  title: "Philippine Compliance Calendar: BIR and SEC deadlines | Aarkledger",
  description:
    "Key recurring BIR and SEC filing deadlines for calendar-year taxpayers in the Philippines, month by month: VAT and percentage tax, withholding tax, income tax returns and SEC annual reports.",
  alternates: { canonical: "https://aarkledger.com/deadlines" },
  openGraph: {
    title: "Philippine Compliance Calendar: BIR and SEC deadlines | Aarkledger",
    description:
      "Key recurring BIR and SEC filing deadlines for calendar-year taxpayers in the Philippines, month by month.",
    url: "https://aarkledger.com/deadlines",
    siteName: "Aarkledger",
    type: "website",
  },
  twitter: {
    title: "Philippine Compliance Calendar: BIR and SEC deadlines | Aarkledger",
    description:
      "Key recurring BIR and SEC filing deadlines for calendar-year taxpayers in the Philippines, month by month.",
  },
};

export default function DeadlinesLayout({ children }) {
  return children;
}
