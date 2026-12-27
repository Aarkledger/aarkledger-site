// Date engine for the compliance calendar. Pure functions on ISO dates
// ("YYYY-MM-DD") so results never depend on the visitor's time zone.

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const pad = (n) => String(n).padStart(2, "0");

/** @param {number} y @param {number} m 1-12 @param {number} d */
export function iso(y, m, d) {
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** @param {string} isoDate */
function toUTC(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** @param {string} isoDate */
export function weekday(isoDate) {
  return new Date(toUTC(isoDate)).getUTCDay();
}

/** @param {string} isoDate @param {number} days */
export function addDays(isoDate, days) {
  const t = new Date(toUTC(isoDate) + days * 86400000);
  return iso(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

/** Whole days from a to b (b - a). */
export function daysBetween(a, b) {
  return Math.round((toUTC(b) - toUTC(a)) / 86400000);
}

/** Today's date in the Philippines (Asia/Manila), whatever the visitor's clock zone. */
export function manilaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** "Tue 1 Sep" style label. */
export function shortLabel(isoDate) {
  const [, m, d] = isoDate.split("-").map(Number);
  return `${DOW[weekday(isoDate)].slice(0, 3)} ${d} ${MONTHS[m - 1].slice(0, 3)}`;
}

/** "Tuesday, 1 September 2026" style label. */
export function longLabel(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return `${DOW[weekday(isoDate)]}, ${d} ${MONTHS[m - 1]} ${y}`;
}

/**
 * Roll a statutory due date forward past weekends and non-working holidays.
 * @param {string} statutory ISO date
 * @param {Map<string, {name: string}>} holidays non-working days by ISO date
 * @returns {{statutory: string, effective: string, moved: boolean, skipped: {date: string, reason: string}[]}}
 */
export function effectiveDate(statutory, holidays) {
  let date = statutory;
  const skipped = [];
  for (let guard = 0; guard < 31; guard++) {
    const wd = weekday(date);
    const holiday = holidays.get(date);
    if (wd === 0 || wd === 6) skipped.push({ date, reason: DOW[wd] });
    else if (holiday) skipped.push({ date, reason: holiday.name });
    else break;
    date = addDays(date, 1);
  }
  return { statutory, effective: date, moved: date !== statutory, skipped };
}

/**
 * Concrete dated deadlines for one year.
 * @param {import("../data/deadlines.mjs").Deadline[]} deadlines
 * @param {number} year
 * @param {Map<string, {name: string}>} holidays
 */
export function deadlinesForYear(deadlines, year, holidays) {
  return deadlines
    .map((dl) => ({ ...dl, year, ...effectiveDate(iso(year, dl.due.month, dl.due.day), holidays) }))
    .sort((a, b) => (a.effective < b.effective ? -1 : a.effective > b.effective ? 1 : 0));
}

/**
 * The first deadline whose effective date is today or later, across the given years.
 * @returns {null | (ReturnType<typeof deadlinesForYear>[number])}
 */
export function nextDeadline(deadlines, years, holidaysFor, today) {
  for (const year of [...years].sort()) {
    const hit = deadlinesForYear(deadlines, year, holidaysFor(year)).find((d) => d.effective >= today);
    if (hit) return hit;
  }
  return null;
}

/** The year the calendar should open on: the year of the next upcoming deadline. */
export function defaultYear(deadlines, years, holidaysFor, today) {
  const next = nextDeadline(deadlines, years, holidaysFor, today);
  if (next) return next.year;
  const sorted = [...years].sort();
  return sorted[sorted.length - 1];
}
