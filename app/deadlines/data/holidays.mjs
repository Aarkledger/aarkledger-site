// Maintained list of Philippine national non-working days that move a filing
// deadline to the next working day.
//
// Status: only the regular holidays whose dates are fixed by law are listed
// so far. Special non-working days and the Eid'l Fitr / Eid'l Adha dates are
// set each year by proclamation and must be added from the Official Gazette
// before publishing. Every entry stays `verified: false` until it has been
// checked against the proclamation for that year.

/**
 * @typedef {Object} Holiday
 * @property {string} date ISO date, YYYY-MM-DD
 * @property {string} name
 * @property {"regular" | "special"} type regular holiday or special non-working day
 * @property {string} basis legal basis
 * @property {string | null} source URL of the proclamation it was verified against
 * @property {boolean} verified
 */

const LAW = "Administrative Code of 1987 (EO 292), Book I, Sec. 26, as amended by RA 9492 and RA 9849";

/** @type {Record<number, Holiday[]>} */
export const HOLIDAYS = {
  2026: [
    { date: "2026-01-01", name: "New Year's Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-04-02", name: "Maundy Thursday", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-04-03", name: "Good Friday", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-04-09", name: "Araw ng Kagitingan", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-05-01", name: "Labor Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-06-12", name: "Independence Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-08-31", name: "National Heroes Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-11-30", name: "Bonifacio Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-12-25", name: "Christmas Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2026-12-30", name: "Rizal Day", type: "regular", basis: LAW, source: null, verified: false },
  ],
  2027: [
    { date: "2027-01-01", name: "New Year's Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-03-25", name: "Maundy Thursday", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-03-26", name: "Good Friday", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-04-09", name: "Araw ng Kagitingan", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-05-01", name: "Labor Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-06-12", name: "Independence Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-08-30", name: "National Heroes Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-11-30", name: "Bonifacio Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-12-25", name: "Christmas Day", type: "regular", basis: LAW, source: null, verified: false },
    { date: "2027-12-30", name: "Rizal Day", type: "regular", basis: LAW, source: null, verified: false },
  ],
};

/** Years the calendar can show: those with a holiday list. */
export const YEARS = Object.keys(HOLIDAYS).map(Number).sort();

/** Non-working days for a year, keyed by ISO date. */
export function holidaysFor(year) {
  return new Map((HOLIDAYS[year] || []).map((h) => [h.date, h]));
}
