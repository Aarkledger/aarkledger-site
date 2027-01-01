// Statutory "on or before" due dates for calendar-year taxpayers.
//
// Every entry needs a `source` URL to an official issuance before publishing;
// `null` means not yet checked. Dates and rules change only with Louie's
// sign-off.

/**
 * @typedef {Object} Deadline
 * @property {string} id stable key
 * @property {"BIR" | "SEC" | "SSS" | "PhilHealth" | "Pag-IBIG" | "LGU"} agency
 * @property {string} form form number(s), e.g. "2550Q / 2551Q"
 * @property {string} title
 * @property {string} period the period the filing covers
 * @property {{ month: number, day: number }} due statutory due date in the filing year (month 1-12)
 * @property {string} desc
 * @property {string | null} source URL of the official issuance that sets the date
 */

/** @type {Deadline[]} */
export const DEADLINES = [
  { id: "vat-pt-q4", agency: "BIR", form: "2550Q / 2551Q", title: "VAT & Percentage Tax — Q4", period: "Q4 of the prior year", due: { month: 1, day: 25 }, desc: "BIR Form 2550Q (VAT) and 2551Q (percentage tax) for the 4th quarter of the prior year.", source: null },
  { id: "inventory-list", agency: "BIR", form: "Inventory list", title: "Annual Inventory List", period: "Prior taxable year", due: { month: 1, day: 30 }, desc: "Submission of the inventory list for taxpayers with a taxable year ending December 31.", source: null },
  { id: "ewt-q4", agency: "BIR", form: "1601-EQ", title: "Expanded Withholding Tax — Q4", period: "Q4 of the prior year", due: { month: 1, day: 31 }, desc: "BIR Form 1601-EQ (quarterly EWT) for Q4 of the prior year.", source: null },
  { id: "wht-comp-annual", agency: "BIR", form: "1604-C", title: "Annual WHT on Compensation", period: "Prior year", due: { month: 1, day: 31 }, desc: "BIR Form 1604-C with the alphalist of employees (prior year).", source: null },
  { id: "fwt-annual", agency: "BIR", form: "1604-F", title: "Annual Final WHT", period: "Prior year", due: { month: 1, day: 31 }, desc: "BIR Form 1604-F with the alphalist (prior year).", source: null },
  { id: "2316-issue", agency: "BIR", form: "2316", title: "Issue Form 2316 to employees", period: "Prior year", due: { month: 1, day: 31 }, desc: "Employers give each employee their Certificate of Compensation Payment / Tax Withheld.", source: null },
  { id: "2316-submit", agency: "BIR", form: "2316", title: "Submit Form 2316 to the BIR", period: "Prior year", due: { month: 2, day: 28 }, desc: "Duplicate 2316s for employees qualified for substituted filing are filed with the BIR.", source: null },
  { id: "ewt-annual", agency: "BIR", form: "1604-E", title: "Annual Alphalist of EWT", period: "Prior year", due: { month: 3, day: 1 }, desc: "BIR Form 1604-E — annual information return of creditable income taxes withheld (expanded).", source: null },
  { id: "itr-annual", agency: "BIR", form: "1701 / 1701A / 1702", title: "Annual Income Tax Return", period: "Prior calendar year", due: { month: 4, day: 15 }, desc: "BIR Form 1701/1701A (individuals) and 1702-RT/EX/MX (corporations) for the prior calendar year.", source: null },
  { id: "vat-pt-q1", agency: "BIR", form: "2550Q / 2551Q", title: "VAT & Percentage Tax — Q1", period: "Q1", due: { month: 4, day: 25 }, desc: "BIR Form 2550Q (VAT) and 2551Q (percentage tax) for Q1.", source: null },
  { id: "ewt-q1", agency: "BIR", form: "1601-EQ", title: "Expanded Withholding Tax — Q1", period: "Q1", due: { month: 4, day: 30 }, desc: "BIR Form 1601-EQ for Q1.", source: null },
  { id: "1701q-q1", agency: "BIR", form: "1701Q", title: "Quarterly ITR (individuals) — Q1", period: "Q1", due: { month: 5, day: 15 }, desc: "BIR Form 1701Q for the first quarter.", source: null },
  { id: "1702q-q1", agency: "BIR", form: "1702Q", title: "Quarterly ITR (corporations) — Q1", period: "Q1", due: { month: 5, day: 30 }, desc: "BIR Form 1702Q — within 60 days after the close of Q1.", source: null },
  { id: "vat-pt-q2", agency: "BIR", form: "2550Q / 2551Q", title: "VAT & Percentage Tax — Q2", period: "Q2", due: { month: 7, day: 25 }, desc: "BIR Form 2550Q and 2551Q for Q2.", source: null },
  { id: "ewt-q2", agency: "BIR", form: "1601-EQ", title: "Expanded Withholding Tax — Q2", period: "Q2", due: { month: 7, day: 31 }, desc: "BIR Form 1601-EQ for Q2.", source: null },
  { id: "1701q-q2", agency: "BIR", form: "1701Q", title: "Quarterly ITR (individuals) — Q2", period: "Q2", due: { month: 8, day: 15 }, desc: "BIR Form 1701Q for the second quarter.", source: null },
  { id: "1702q-q2", agency: "BIR", form: "1702Q", title: "Quarterly ITR (corporations) — Q2", period: "Q2", due: { month: 8, day: 29 }, desc: "BIR Form 1702Q — within 60 days after the close of Q2.", source: null },
  { id: "itr-2nd-installment", agency: "BIR", form: "1701 (2nd installment)", title: "2nd income-tax installment (individuals)", period: "Prior calendar year", due: { month: 10, day: 15 }, desc: "For individuals who opted to pay the annual income tax in two installments.", source: null },
  { id: "vat-pt-q3", agency: "BIR", form: "2550Q / 2551Q", title: "VAT & Percentage Tax — Q3", period: "Q3", due: { month: 10, day: 25 }, desc: "BIR Form 2550Q and 2551Q for Q3.", source: null },
  { id: "ewt-q3", agency: "BIR", form: "1601-EQ", title: "Expanded Withholding Tax — Q3", period: "Q3", due: { month: 10, day: 31 }, desc: "BIR Form 1601-EQ for Q3.", source: null },
  { id: "1701q-q3", agency: "BIR", form: "1701Q", title: "Quarterly ITR (individuals) — Q3", period: "Q3", due: { month: 11, day: 15 }, desc: "BIR Form 1701Q for the third quarter.", source: null },
  { id: "1702q-q3", agency: "BIR", form: "1702Q", title: "Quarterly ITR (corporations) — Q3", period: "Q3", due: { month: 11, day: 29 }, desc: "BIR Form 1702Q — within 60 days after the close of Q3.", source: null },
];

/** Date Louie signed off the dates (PR 18); null until verified. Source URLs per deadline are still to add. */
export const LAST_VERIFIED = "2027-01-01";
