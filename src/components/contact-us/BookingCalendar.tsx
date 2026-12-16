"use client";

// Placeholder scheduler until the Calendly embed is added. Selecting a date/time opens a
// pre-filled email request; replace this component with the Calendly widget later.
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import SendArrow from "./SendArrow";

const EMAIL = "contactus@ssasoft.com";
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TIMES = ["Morning", "Afternoon"] as const;
type Slot = (typeof TIMES)[number];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const fmtMonth = (d: Date) => d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
const fmtLong = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
const fmtFull = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

export default function BookingCalendar() {
  // "Today" is only known on the client; set after mount to avoid a hydration mismatch.
  const [today, setToday] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [selected, setSelected] = useState<Date | null>(null);
  const [slot, setSlot] = useState<Slot>("Morning");

  useEffect(() => {
    const t = startOfDay(new Date());
    setToday(t);
    setMonth(new Date(t.getFullYear(), t.getMonth(), 1));
    setSelected(t);
  }, []);

  const days: (Date | null)[] = [];
  if (month) {
    const lead = (month.getDay() + 6) % 7; // Monday-first offset
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let i = 0; i < lead; i++) days.push(null);
    for (let d = 1; d <= count; d++) days.push(new Date(month.getFullYear(), month.getMonth(), d));
  }

  const atCurrentMonth = !!(month && today && month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth());
  const shiftMonth = (by: number) => month && setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1));

  const requestHref = selected
    ? `mailto:${EMAIL}?subject=${encodeURIComponent("Free 30-minute call request")}&body=${encodeURIComponent(
        `Hi SSA Soft,\n\nI'd like to book a free 30-minute call.\n\nPreferred date: ${fmtFull(selected)}\nPreferred time: ${slot} (Eastern Time)\n\nAbout my project:\n`,
      )}`
    : `mailto:${EMAIL}`;

  return (
    <>
      <div className="cu-book-cal">
        <h3 className="cu-book-col-title">Choose your preferred date</h3>
        <div className="cu-cal-head">
          <span className="cu-cal-month" aria-live="polite">
            {month ? fmtMonth(month) : " "}
          </span>
          <div className="cu-cal-nav">
            <button type="button" onClick={() => shiftMonth(-1)} disabled={!month || atCurrentMonth} aria-label="Previous month">
              <ChevronLeft size={16} strokeWidth={2.2} />
            </button>
            <button type="button" onClick={() => shiftMonth(1)} disabled={!month} aria-label="Next month">
              <ChevronRight size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>
        <div className="cu-cal-grid">
          {WEEKDAYS.map((w) => (
            <span key={w} className="cu-cal-weekday" aria-hidden="true">
              {w}
            </span>
          ))}
          {days.map((d, i) =>
            d ? (
              <button
                key={d.toISOString()}
                type="button"
                className={"cu-cal-day" + (selected && sameDay(d, selected) ? " is-selected" : "")}
                disabled={!!today && d < today}
                aria-pressed={!!selected && sameDay(d, selected)}
                aria-label={fmtFull(d)}
                onClick={() => setSelected(d)}
              >
                {d.getDate()}
              </button>
            ) : (
              <span key={`blank-${i}`} aria-hidden="true" />
            ),
          )}
        </div>
        <p className="cu-book-tz">Time zone: Eastern Time (US &amp; Canada)</p>
      </div>

      <div className="cu-book-time">
        <h3 className="cu-book-date">{selected ? fmtLong(selected) : " "}</h3>
        <p className="cu-book-label" id="cu-time-label">
          Your preferred time
        </p>
        <div className="cu-time-options" role="group" aria-labelledby="cu-time-label">
          {TIMES.map((t) => (
            <button key={t} type="button" className={"cu-time" + (slot === t ? " is-selected" : "")} aria-pressed={slot === t} onClick={() => setSlot(t)}>
              {t}
            </button>
          ))}
        </div>
        <a className="cu-btn cu-btn--blue cu-book-submit" href={requestHref}>
          Request a free call <SendArrow />
        </a>
        <p className="cu-book-note">Final availability and meeting time will be confirmed by email.</p>
      </div>
    </>
  );
}
