import test from "node:test";
import assert from "node:assert/strict";

import {
  addDays,
  daysBetween,
  defaultYear,
  effectiveDate,
  iso,
  manilaToday,
  nextDeadline,
  weekday,
} from "../app/deadlines/lib/dates.mjs";
import { HOLIDAYS, YEARS, holidaysFor } from "../app/deadlines/data/holidays.mjs";
import { DEADLINES } from "../app/deadlines/data/deadlines.mjs";

test("Sat 29 Aug 2026 skips Sunday and National Heroes Day (Mon 31 Aug) to Tue 1 Sep", () => {
  const r = effectiveDate("2026-08-29", holidaysFor(2026));
  assert.equal(r.effective, "2026-09-01");
  assert.equal(r.moved, true);
  assert.deepEqual(
    r.skipped.map((s) => s.date),
    ["2026-08-29", "2026-08-30", "2026-08-31"]
  );
  assert.equal(r.skipped[2].reason, "National Heroes Day");
});

test("Sun 29 Nov 2026 skips Bonifacio Day (Mon 30 Nov) to Tue 1 Dec", () => {
  const r = effectiveDate("2026-11-29", holidaysFor(2026));
  assert.equal(r.effective, "2026-12-01");
  assert.equal(r.skipped.at(-1).reason, "Bonifacio Day");
});

test("a working day is not moved", () => {
  const r = effectiveDate("2026-04-15", holidaysFor(2026)); // Wednesday
  assert.equal(r.effective, "2026-04-15");
  assert.equal(r.moved, false);
  assert.deepEqual(r.skipped, []);
});

test("a plain weekend moves to Monday", () => {
  assert.equal(effectiveDate("2026-03-01", holidaysFor(2026)).effective, "2026-03-02"); // Sunday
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
  assert.equal(defaultYear(DEADLINES, YEARS, holidaysFor, "2026-12-27"), 2027);
  const next = nextDeadline(DEADLINES, YEARS, holidaysFor, "2026-12-27");
  assert.equal(next.year, 2027);
  assert.ok(next.effective >= "2026-12-27");
});

test("mid-year it opens on the current year", () => {
  assert.equal(defaultYear(DEADLINES, YEARS, holidaysFor, "2026-06-01"), 2026);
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

test("Maundy Thursday and Good Friday match Easter", () => {
  for (const year of YEARS) {
    const byName = Object.fromEntries(HOLIDAYS[year].map((h) => [h.name, h.date]));
    assert.equal(byName["Maundy Thursday"], addDays(easter(year), -3), `${year} Maundy Thursday`);
    assert.equal(byName["Good Friday"], addDays(easter(year), -2), `${year} Good Friday`);
  }
});

test("National Heroes Day is the last Monday of August", () => {
  for (const year of YEARS) {
    const d = HOLIDAYS[year].find((h) => h.name === "National Heroes Day").date;
    assert.equal(weekday(d), 1);
    assert.ok(addDays(d, 7).slice(5, 7) === "09", `${year}: no later Monday in August`);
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

test("every holiday is verified against a proclamation", { todo: "verify against the Official Gazette proclamations" }, () => {
  for (const year of YEARS) for (const h of HOLIDAYS[year]) assert.ok(h.verified && h.source, `${h.date} ${h.name}`);
});
