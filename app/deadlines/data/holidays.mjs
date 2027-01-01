// Philippine holidays that can move a filing deadline, by year.
//
// Source: owner-supplied holiday sheet (27 Dec 2026), built from
// Proclamation No. 1006, s. 2025 (2026 holidays), Proc. 1189 and 1264, s. 2026
// (Eid'l Fitr and Eid'l Adha 2026), Proc. 1238 as amended by 1239 and Proc. 1447
// (ASEAN Summit special days), and Proclamation No. 1427, s. 2026 (2027 holidays).
// The sheet notes that the 2026 and 2027 dates were taken from secondary lists:
// check them against the signed proclamations. Eid'l Fitr and Eid'l Adha 2027 are
// estimates until proclaimed.
//
// moves:
//   "yes"           nationwide non-working day: the deadline moves to the next working day
//   "no"            special working day: the deadline does not move
//   "local"         local non-working day: does not move the national date; confirm with the RDO
//   "if-proclaimed" estimated date: shown as a possible move until proclaimed

/**
 * @typedef {Object} Holiday
 * @property {string} date ISO date, YYYY-MM-DD
 * @property {string} name
 * @property {"regular" | "special" | "special-working"} type
 * @property {"yes" | "no" | "local" | "if-proclaimed"} moves
 * @property {string} coverage
 * @property {string} basis proclamation or law
 * @property {"final" | "estimate"} status
 * @property {string} [note]
 */

/** @type {Record<number, Holiday[]>} */
export const HOLIDAYS = {
  2026: [
    { date: "2026-01-01", name: "New Year's Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-02-17", name: "Chinese New Year", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-02-24", name: "Cebu City Charter Day", type: "special", moves: "local", coverage: "Cebu City", basis: "RA 7287", status: "final" },
    { date: "2026-02-25", name: "EDSA Anniversary", type: "special-working", moves: "no", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-03-20", name: "Eid'l Fitr", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1189", status: "final" },
    { date: "2026-04-02", name: "Maundy Thursday", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-04-03", name: "Good Friday", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-04-04", name: "Black Saturday", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-04-09", name: "Araw ng Kagitingan", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-05-01", name: "Labor Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-05-06", name: "ASEAN Summit (Cebu)", type: "special", moves: "local", coverage: "Cebu City, Mandaue, Lapu-Lapu, Cordova", basis: "Proc. 1238, amended by 1239", status: "final" },
    { date: "2026-05-07", name: "ASEAN Summit (Cebu)", type: "special", moves: "local", coverage: "Cebu City, Mandaue, Lapu-Lapu, Cordova", basis: "Proc. 1238, amended by 1239", status: "final" },
    { date: "2026-05-08", name: "ASEAN Summit (Cebu)", type: "special", moves: "local", coverage: "Cebu City, Mandaue, Lapu-Lapu, Cordova", basis: "Proc. 1238, amended by 1239", status: "final" },
    { date: "2026-05-27", name: "Eid'l Adha", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1264", status: "final" },
    { date: "2026-06-12", name: "Independence Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-08-06", name: "Cebu Provincial Charter Day", type: "special", moves: "local", coverage: "Cebu Province, incl. Cebu City", basis: "Provincial charter law (number to confirm)", status: "final" },
    { date: "2026-08-21", name: "Ninoy Aquino Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-08-31", name: "National Heroes Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-11-01", name: "All Saints' Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-11-02", name: "All Souls' Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-11-16", name: "ASEAN Summit (NCR)", type: "special", moves: "local", coverage: "NCR", basis: "Proc. 1447", status: "final", note: "BIR advisory moved covered RDOs' deadlines to Nov 19, 2026" },
    { date: "2026-11-17", name: "ASEAN Summit (NCR)", type: "special", moves: "local", coverage: "NCR", basis: "Proc. 1447", status: "final", note: "BIR advisory moved covered RDOs' deadlines to Nov 19, 2026" },
    { date: "2026-11-18", name: "ASEAN Summit (NCR)", type: "special", moves: "local", coverage: "NCR", basis: "Proc. 1447", status: "final", note: "BIR advisory moved covered RDOs' deadlines to Nov 19, 2026" },
    { date: "2026-11-30", name: "Bonifacio Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-12-08", name: "Immaculate Conception", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-12-24", name: "Christmas Eve", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-12-25", name: "Christmas Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-12-30", name: "Rizal Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
    { date: "2026-12-31", name: "Last Day of the Year", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1006", status: "final" },
  ],
  2027: [
    { date: "2027-01-01", name: "New Year's Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-02-06", name: "Chinese New Year", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-02-24", name: "Cebu City Charter Day", type: "special", moves: "local", coverage: "Cebu City", basis: "RA 7287", status: "final" },
    { date: "2027-02-25", name: "EDSA Anniversary", type: "special-working", moves: "no", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-03-10", name: "Eid'l Fitr", type: "regular", moves: "if-proclaimed", coverage: "Nationwide", basis: "Proclamation pending", status: "estimate", note: "Estimate (Mar 9–10)" },
    { date: "2027-03-25", name: "Maundy Thursday", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-03-26", name: "Good Friday", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-03-27", name: "Black Saturday", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-04-09", name: "Araw ng Kagitingan", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-05-01", name: "Labor Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-05-17", name: "Eid'l Adha", type: "regular", moves: "if-proclaimed", coverage: "Nationwide", basis: "Proclamation pending", status: "estimate", note: "Estimate (May 16–17)" },
    { date: "2027-06-12", name: "Independence Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-08-06", name: "Cebu Provincial Charter Day", type: "special", moves: "local", coverage: "Cebu Province, incl. Cebu City", basis: "Provincial charter law (number to confirm)", status: "final" },
    { date: "2027-08-21", name: "Ninoy Aquino Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-08-30", name: "National Heroes Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-11-01", name: "All Saints' Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-11-02", name: "All Souls' Day", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-11-30", name: "Bonifacio Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-12-08", name: "Immaculate Conception", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-12-24", name: "Christmas Eve", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-12-25", name: "Christmas Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-12-30", name: "Rizal Day", type: "regular", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
    { date: "2027-12-31", name: "Last Day of the Year", type: "special", moves: "yes", coverage: "Nationwide", basis: "Proc. 1427", status: "final" },
  ],
};

/** Years the calendar can show: those with a holiday list. */
export const YEARS = Object.keys(HOLIDAYS).map(Number).sort();

const ALL = Object.values(HOLIDAYS).flat();
const index = (pred) => new Map(ALL.filter(pred).map((h) => [h.date, h]));

/** Nationwide non-working days across all years, so a date can roll into the next year. */
export const FIRM = index((h) => h.moves === "yes");
/** FIRM plus estimated holidays that are not yet proclaimed. */
export const WITH_ESTIMATES = index((h) => h.moves === "yes" || h.moves === "if-proclaimed");
/** Local non-working days, for "check with your RDO" notes. */
export const LOCAL = index((h) => h.moves === "local");

/** Non-working days that move deadlines (the same map for every year). */
export function holidaysFor() {
  return FIRM;
}
