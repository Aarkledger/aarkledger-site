"use client";

import { useEffect, useMemo, useState } from "react";
import { DEADLINES, LAST_VERIFIED } from "./data/deadlines.mjs";
import { FIRM, HOLIDAYS, LOCAL, WITH_ESTIMATES, YEARS } from "./data/holidays.mjs";
import {
  MONTHS,
  DOW,
  daysBetween,
  deadlinesForYear,
  defaultYear,
  longLabel,
  manilaToday,
  nextDeadline,
  shortLabel,
  weekday,
} from "./lib/dates.mjs";

function countdown(days) {
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `In ${days} days`;
}

const MAPS = { firm: FIRM, estimates: WITH_ESTIMATES, local: LOCAL };

function movedNote(item) {
  const reasons = item.skipped.map((s) => (DOW.includes(s.reason) ? s.reason : `${s.reason} (${shortLabel(s.date)})`));
  return `Statutory date ${shortLabel(item.statutory)}. Moves past ${reasons.join(", ")}.`;
}

function proclaimedNote(item) {
  const { effective, holiday, date } = item.ifProclaimed;
  return `Moves to ${shortLabel(effective)} if ${holiday} is proclaimed for ${date ? shortLabel(date) : "that week"}.`;
}

function localNote(item) {
  const h = item.local;
  return `${h.coverage}: ${h.name} on this date${h.note ? `. ${h.note}` : ""}. Confirm with your RDO.`;
}

const EFFECT = {
  yes: "Moves deadlines",
  no: "Does not move deadlines",
  local: "Local: check with your RDO",
  "if-proclaimed": "Moves deadlines once proclaimed",
};

const TYPE_LABEL = {
  regular: "Regular holiday",
  special: "Special non-working day",
  "special-working": "Special working day",
};

export default function DeadlinesCalendar({ initialToday }) {
  // The server passes its Manila date so the first client render matches the
  // HTML; the browser then switches to its own clock, still in Manila time.
  const [today, setToday] = useState(initialToday);
  const [chosenYear, setChosenYear] = useState(null);
  const [agency, setAgency] = useState("all");

  useEffect(() => {
    setToday(manilaToday());
  }, []);

  const autoYear = useMemo(() => defaultYear(DEADLINES, YEARS, MAPS, today), [today]);
  const year = chosenYear ?? autoYear;
  const next = useMemo(() => nextDeadline(DEADLINES, YEARS, MAPS, today), [today]);

  const showBir = agency === "all" || agency === "BIR";
  const showSec = agency === "all" || agency === "SEC";

  const byMonth = useMemo(() => {
    const items = deadlinesForYear(DEADLINES, year, MAPS);
    return MONTHS.map((name, i) => ({
      name,
      items: items.filter((x) => Number(x.effective.slice(5, 7)) === i + 1 && Number(x.effective.slice(0, 4)) === year),
    }));
  }, [year]);

  return (
    <div className="cal-page">
      <header className="cal-hero">
        <div className="container">
          <div className="cal-topbar">
            <a href="/" className="brand" aria-label="Aarkledger" style={{ color: "#fff", fontWeight: 800, fontSize: "1.25rem" }}>
              AARKLEDGER
            </a>
            <a href="/" className="cal-back">← Back to main site</a>
          </div>
          <h1>Philippine Compliance Calendar</h1>
          <p>
            Key recurring SEC and BIR filing deadlines for calendar-year
            taxpayers, with the working day each due date moves to when it
            falls on a weekend or a holiday.
          </p>

          {next && (
            <section className="cal-next" aria-labelledby="cal-next-h">
              <div className="cal-next-head">
                <span id="cal-next-h" className="cal-next-label">Next deadline</span>
                <span className="cal-next-count">{countdown(daysBetween(today, next.effective))}</span>
              </div>
              <p className="cal-next-title">
                <span className={`cal-tag ${next.agency === "SEC" ? "sec" : "bir"}`}>{next.agency}</span>
                {next.title}
              </p>
              <p className="cal-next-date">{longLabel(next.effective)}</p>
              {next.moved && <p className="cal-next-moved">{movedNote(next)}</p>}
              {next.ifProclaimed && <p className="cal-next-moved">{proclaimedNote(next)}</p>}
              {next.local && <p className="cal-next-moved">{localNote(next)}</p>}
            </section>
          )}

          <div className="cal-controls">
            <div className="cal-toggle" role="group" aria-label="Year">
              {YEARS.map((y) => (
                <button
                  key={y}
                  className={year === y ? "active" : ""}
                  aria-pressed={year === y}
                  onClick={() => setChosenYear(y)}
                >
                  {y}
                </button>
              ))}
            </div>
            <div className="cal-toggle" role="group" aria-label="Agency">
              {[
                ["all", "All"],
                ["BIR", "BIR"],
                ["SEC", "SEC"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={agency === key ? "active" : ""}
                  aria-pressed={agency === key}
                  onClick={() => setAgency(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p className="cal-verified">
            {LAST_VERIFIED ? `Last verified ${longLabel(LAST_VERIFIED)}` : "Last verified: pending review"}
          </p>
        </div>
      </header>

      <main className="container" style={{ paddingBottom: 20 }}>
        {showSec && (
          <section className="cal-note" style={{ marginTop: 40 }}>
            <h3>
              <span className="cal-tag sec">SEC</span> &nbsp;Securities and
              Exchange Commission filings
            </h3>
            <ul>
              <li>
                <strong>Annual Financial Statements (AFS)</strong> — audited FS
                (stamped &ldquo;received&rdquo; by the BIR) are filed with the SEC on a
                staggered schedule based on the <strong>last digit of your SEC
                registration number</strong>. For calendar-year companies the
                filing window runs in the weeks after the April 15 income-tax
                deadline; the SEC releases the exact coding schedule each year.
              </li>
              <li>
                <strong>General Information Sheet (GIS)</strong> — filed within
                <strong> 30 calendar days</strong> from the annual
                stockholders&rsquo; meeting (stock), the annual members&rsquo;
                meeting (non-stock), or the anniversary of the SEC license
                (foreign corporations). Beneficial-ownership information is filed
                together with the GIS.
              </li>
              <li>
                Filing is done through the SEC&rsquo;s electronic system (eFAST);
                exact dates and requirements are set by SEC advisories issued
                for {year}.
              </li>
            </ul>
          </section>
        )}

        {showBir &&
          byMonth.map((month) =>
            month.items.length === 0 ? null : (
              <section className="cal-month" key={month.name}>
                <h2>{month.name} {year}</h2>
                {month.items.map((item) => {
                  const [, m, d] = item.effective.split("-").map(Number);
                  const past = item.effective < today;
                  return (
                    <div className={`cal-row${past ? " is-past" : ""}`} key={item.id}>
                      <div>
                        <span className="cal-date">
                          {MONTHS[m - 1].slice(0, 3)} {d}
                        </span>
                        <span className="cal-dow">{DOW[weekday(item.effective)]}</span>
                      </div>
                      <div className="cal-body">
                        <strong>{item.title}</strong>
                        <span>{item.desc}</span>
                        {item.moved && <span className="cal-weekend">{movedNote(item)}</span>}
                        {item.ifProclaimed && <span className="cal-weekend">{proclaimedNote(item)}</span>}
                        {item.local && <span className="cal-weekend cal-local">{localNote(item)}</span>}
                      </div>
                      <span className="cal-tag bir">{item.agency}</span>
                    </div>
                  );
                })}
              </section>
            )
          )}

        {showBir && (
          <section className="cal-note">
            <h3>Recurring monthly obligations</h3>
            <ul>
              <li>
                <strong>Form 1601-C</strong> — monthly remittance of withholding
                tax on compensation, on or before the 10th of the following
                month.
              </li>
              <li>
                <strong>Form 0619-E</strong> — monthly remittance of expanded
                withholding tax for the first two months of each quarter, on or
                before the 10th of the following month.
              </li>
              <li>
                eFPS filers may follow slightly different dates depending on
                their industry grouping.
              </li>
            </ul>
          </section>
        )}

        <details className="cal-holidays">
          <summary>Holidays in {year} and how they affect deadlines</summary>
          <ul>
            {(HOLIDAYS[year] || []).map((h) => (
              <li key={h.date + h.name}>
                <span className="cal-holiday-date">{shortLabel(h.date)}</span>
                <span className="cal-holiday-name">
                  {h.name}
                  {h.coverage !== "Nationwide" && <span className="cal-holiday-cov"> · {h.coverage}</span>}
                  {h.status === "estimate" && <span className="cal-holiday-cov"> · estimated, awaiting proclamation</span>}
                </span>
                <span className="cal-holiday-type">
                  <strong>{EFFECT[h.moves]}</strong> · {TYPE_LABEL[h.type]} · {h.basis}
                </span>
              </li>
            ))}
          </ul>
        </details>

        <p className="cal-disclaimer">
          <strong>Please note:</strong> these are the standard statutory due
          dates for calendar-year taxpayers, provided for general guidance only.
          When a due date falls on a Saturday, Sunday or holiday, e-filing and
          payment move to the next business day (RMC 65-2016), and the calendar
          shows both dates. A special working day, such as EDSA Anniversary,
          does not move a deadline. Local holidays are flagged but not applied:
          confirm with your RDO before relying on one. Covered
          forms, filing channels, and dates can change through BIR revenue
          issuances and SEC advisories, and fiscal-year taxpayers follow a
          different schedule. Always confirm against the latest official BIR
          and SEC issuances — and reach out to Aarkledger for the obligations
          specific to your entity.
        </p>
      </main>
    </div>
  );
}
