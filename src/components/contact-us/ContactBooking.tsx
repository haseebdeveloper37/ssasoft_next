import BookingCalendar from "./BookingCalendar";

export default function ContactBooking() {
  return (
    <section className="cu-booking" id="book-call" aria-labelledby="cu-booking-heading">
      <div className="cu-container">
        <span className="cu-eyebrow">Prefer to talk it through?</span>
        <h2 id="cu-booking-heading" className="cu-section-title">
          Book a free 30-minute call
        </h2>
        <p className="cu-booking-sub">A focused conversation about your goals, challenges, and next steps.</p>

        <div className="cu-book-card">
          <div className="cu-book-info">
            <span className="cu-eyebrow">SSA Soft</span>
            <h3>
              Let&rsquo;s talk about <br />
              your next project.
            </h3>
            <p className="cu-book-meta">
              30 minutes <span aria-hidden="true">·</span> Online meeting
            </p>
            <p>Bring your idea, questions, or current challenge. We&rsquo;ll explore the right approach together.</p>
            <hr />
            <p>
              No perfect brief needed.
              <br />
              Just a useful first conversation.
            </p>
          </div>
          {/* TODO: replace BookingCalendar with the Calendly inline embed. */}
          <BookingCalendar />
        </div>
      </div>
    </section>
  );
}
