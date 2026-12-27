import test from "node:test";
import assert from "node:assert/strict";

import {
  addDays,
  daysBetween,
  deadlinesForYear,
  defaultYear,
  effectiveDate,
  iso,
  manilaToday,
  nextDeadline,
  weekday,
} from "../app/deadlines/lib/dates.mjs";
import { FIRM, HOLIDAYS, LOCAL, WITH_ESTIMATES, YEARS } from "../app/deadlines/data/holidays.mjs";
import { DEADLINES } from "../app/deadlines/data/deadlines.mjs";

const MAPS = { firm: FIRM, estimates: WITH_ESTIMATES, local: LOCAL };
const eff = (d, map = FIRM) => effectiveDate(d, map).effective;

// The two cases named in the site review (task 2).
test("Sat 29 Aug 2026 skips Sunday and National Heroes Day (Mon 31 Aug) to Tue 1 Sep", () => {
  const r = effectiveDate("2026-08-29", FIRM);
  assert.equal(r.effective, "2026-09-01");
  assert.deepEqual(r.skipped.map((s) => s.date), ["2026-08-29", "2026-08-30", "2026-08-31"]);
  assert.equal(r.skipped[2].reason, "National Heroes Day");
});

test("Sun 29 Nov 2026 skips Bonifacio Day (Mon 30 Nov) to Tue 1 Dec", () => {
  const r = effectiveDate("2026-11-29", FIRM);
  assert.equal(r.effective, "2026-12-01");
  assert.equal(r.skipped.at(-1).reason, "Bonifacio Day");
});

// The worked examples in the owner's holiday sheet (Deadlines tab).
test("sheet: a deadline on Thu 31 Dec 2026 rolls into the next year, to Mon 4 Jan 2027", () => {
  assert.equal(eff("2026-12-31"), "2027-01-04");
  assert.equal(eff("2026-12-31", WITH_ESTIMATES), "2027-01-04");
});

test("sheet: 1601-C for Feb 2027 (Wed 10 Mar) moves only if Eid'l Fitr is proclaimed for 10 Mar", () => {
  assert.equal(eff("2027-03-10"), "2027-03-10");
  assert.equal(eff("2027-03-10", WITH_ESTIMATES), "2027-03-11");
});

test("sheet: 2550Q Q1 2027 (Sun 25 Apr) moves to Mon 26 Apr", () => {
  assert.equal(eff("2027-04-25"), "2027-04-26");
  assert.equal(eff("2027-04-25", WITH_ESTIMATES), "2027-04-26");
});

test("sheet: 1701Q Q1 2027 (Sat 15 May) moves to Mon 17 May, or Tue 18 May if Eid'l Adha is proclaimed for 17 May", () => {
  assert.equal(eff("2027-05-15"), "2027-05-17");
  assert.equal(eff("2027-05-15", WITH_ESTIMATES), "2027-05-18");
  const q1 = deadlinesForYear(DEADLINES, 2027, MAPS).find((d) => d.id === "1701q-q1");
  assert.deepEqual(q1.ifProclaimed, { effective: "2027-05-18", holiday: "Eid'l Adha", date: "2027-05-17" });
});

test("sheet: 1702Q Q2 2027 (Sun 29 Aug) skips National Heroes Day to Tue 31 Aug", () => {
  assert.equal(eff("2027-08-29"), "2027-08-31");
});

// The rules in the owner's sheet (BIR rules tab).
test("a special working day (EDSA Anniversary, 25 Feb) does not move a deadline", () => {
  assert.equal(eff("2027-02-25"), "2027-02-25");
  assert.equal(eff("2026-02-25"), "2026-02-25");
});

test("a local holiday does not move the national date, but is flagged", () => {
  assert.equal(eff("2026-02-24"), "2026-02-24"); // Cebu City Charter Day
  // 1701Q Q3 2026: Sun 15 Nov -> Mon 16 Nov nationally; 16 Nov is an ASEAN Summit day in NCR.
  const q3 = deadlinesForYear(DEADLINES, 2026, MAPS).find((d) => d.id === "1701q-q3");
  assert.equal(q3.effective, "2026-11-16");
  assert.equal(q3.local.coverage, "NCR");
  assert.match(q3.local.note, /Nov 19, 2026/);
});

test("All Saints' and All Souls' Days move the Q3 1601-EQ to Tue 3 Nov 2026 and Wed 3 Nov 2027", () => {
  const ewt = (y) => deadlinesForYear(DEADLINES, y, MAPS).find((d) => d.id === "ewt-q3").effective;
  assert.equal(ewt(2026), "2026-11-03");
  assert.equal(ewt(2027), "2027-11-03");
});

test("a working day is not moved; a plain weekend moves to Monday", () => {
  assert.equal(effectiveDate("2026-04-15", FIRM).moved, false);
  assert.equal(eff("2026-03-01"), "2026-03-02");
});

test("Manila date is used, not the visitor's time zone", () => {
  // 31 Dec 2026 16:30 UTC is already 1 Jan 2027 00:30 in Manila (UTC+8).
  assert.equal(manilaToday(new Date(Date.UTC(2026, 11, 31, 16, 30))), "2027-01-01");
  assert.equal(manilaToday(new Date(Date.UTC(2026, 11, 31, 15, 59))), "2026-12-31");
});

test("date helpers", () => {
  assert.equal(weekday("2026-08-29"), 6);
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(daysBetween("2026-12-27", "2027-01-25"), 29);
  assert.equal(iso(2027, 3, 5), "2027-03-05");
});

test("on 27 Dec 2026 the calendar opens on 2027, with a deadline still ahead", () => {
  assert.equal(defaultYear(DEADLINES, YEARS, MAPS, "2026-12-27"), 2027);
  const next = nextDeadline(DEADLINES, YEARS, MAPS, "2026-12-27");
  assert.equal(next.year, 2027);
  assert.ok(next.effective >= "2026-12-27");
});

test("mid-year it opens on the current year", () => {
  assert.equal(defaultYear(DEADLINES, YEARS, MAPS, "2026-06-01"), 2026);
});

// Holy Week in the holiday list must match the Gregorian Easter date.
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(y, month, day);
}

test("Maundy Thursday, Good Friday and Black Saturday match Easter", () => {
  for (const year of YEARS) {
    const byName = Object.fromEntries(HOLIDAYS[year].map((h) => [h.name, h.date]));
    assert.equal(byName["Maundy Thursday"], addDays(easter(year), -3), `${year} Maundy Thursday`);
    assert.equal(byName["Good Friday"], addDays(easter(year), -2), `${year} Good Friday`);
    assert.equal(byName["Black Saturday"], addDays(easter(year), -1), `${year} Black Saturday`);
  }
});

test("National Heroes Day is the last Monday of August", () => {
  for (const year of YEARS) {
    const d = HOLIDAYS[year].find((h) => h.name === "National Heroes Day").date;
    assert.equal(weekday(d), 1);
    assert.equal(addDays(d, 7).slice(5, 7), "09", `${year}: no later Monday in August`);
  }
});

test("every holiday has a basis, and estimates are flagged as such", () => {
  for (const year of YEARS) {
    for (const h of HOLIDAYS[year]) {
      assert.ok(h.basis, `${h.date} ${h.name} has no basis`);
      assert.equal(h.date.slice(0, 4), String(year), `${h.date} filed under ${year}`);
      if (h.status === "estimate") assert.equal(h.moves, "if-proclaimed", `${h.date} estimate must not move firmly`);
    }
  }
});

test("every deadline has a valid statutory date and a unique id", () => {
  const ids = new Set();
  for (const dl of DEADLINES) {
    assert.ok(!ids.has(dl.id), `duplicate id ${dl.id}`);
    ids.add(dl.id);
    const d = iso(2027, dl.due.month, dl.due.day);
    assert.equal(addDays(addDays(d, 1), -1), d, `${dl.id} has an impossible date`);
  }
});

test("every deadline cites an official source", { todo: "fill in after checking each date against BIR/SEC issuances" }, () => {
  for (const dl of DEADLINES) assert.ok(dl.source, `${dl.id} has no source`);
});
