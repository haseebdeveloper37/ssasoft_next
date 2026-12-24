import SendArrow from "./SendArrow";

const ADDRESS_LINE_1 = "21800 Haggerty Road, Suite 111";
const ADDRESS_LINE_2 = "Northville, MI 48167";
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${ADDRESS_LINE_1} ${ADDRESS_LINE_2}`)}`;
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.29218540272!2d-83.43555622406411!3d42.44993717118415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824ae0f8d670703%3A0x91427d1c930bf8c8!2s21800%20Haggerty%20Rd%2C%20Northville%2C%20MI%2048167%2C%20USA!5e1!3m2!1sen!2s!4v1794822137259!5m2!1sen!2s";

export default function ContactLocation() {
  return (
    <section className="cu-location" id="location" aria-labelledby="cu-location-heading">
      <div className="cu-container">
        <div className="cu-location-head">
          <div>
            <span className="cu-eyebrow">Come say hello</span>
            <h2 id="cu-location-heading" className="cu-section-title">
              Find us in Northville
            </h2>
            <p className="cu-location-sub">Our office location, with directions available in Google Maps.</p>
          </div>
          <a className="cu-btn cu-btn--blue cu-directions" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            Get directions <SendArrow />
            <span className="hv2-sr-only"> (opens Google Maps in a new tab)</span>
          </a>
        </div>

        <div className="cu-map">
          <iframe
            src={MAP_EMBED_URL}
            title="SSA Soft office location map"
            width="100%"
            height="100%"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <address className="cu-map-card">
            <strong>SSA Soft</strong>
            <span>{ADDRESS_LINE_1}</span>
            <span>{ADDRESS_LINE_2}</span>
          </address>
        </div>
      </div>
    </section>
  );
}
