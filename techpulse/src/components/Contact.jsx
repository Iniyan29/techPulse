import { forwardRef, useEffect, useRef, useState } from "react";
import { BUSINESS, getOpenStatus, whatsappLink } from "../lib/business";
import { Arrow, Button } from "./ui";
import "./Contact.css";

const serviceOptions = [
  "Laptop / Desktop Repair",
  "Custom PC Build",
  "Hardware Upgrade",
  "Software / OS Install",
  "Virus Removal",
  "Data Recovery",
  "Network Setup",
  "Purchase Inquiry",
  "Other",
];

const EMPTY = { name: "", phone: "", email: "", service: "", message: "" };

const Field = forwardRef(function Field({ label, name, as: Tag = "input", optional, ...props }, ref) {
  return (
    <div className="field">
      <Tag ref={ref} id={`f-${name}`} name={name} placeholder=" " className="field__input" {...props} />
      <label htmlFor={`f-${name}`} className="field__label">
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
    </div>
  );
});

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [highlight, setHighlight] = useState(false);
  const nameRef = useRef(null);
  const status = getOpenStatus();

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Pre-fill from "Book this service" / "Enquire" elsewhere on the page
  useEffect(() => {
    const onEnquire = (e) => {
      const { service, message } = e.detail || {};
      setSent(false);
      setForm((f) => ({
        ...f,
        service: serviceOptions.includes(service) ? service : f.service,
        message: message || f.message,
      }));
      setHighlight(true);
      setTimeout(() => setHighlight(false), 1600);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener("tp:enquire", onEnquire);
    return () => window.removeEventListener("tp:enquire", onEnquire);
  }, []);

  // Hand the enquiry to WhatsApp, pre-typed and addressed to the store
  const handleSubmit = (e) => {
    e.preventDefault();
    const details = [
      `*Name:* ${form.name.trim()}`,
      form.phone.trim() && `*Phone:* ${form.phone.trim()}`,
      form.email.trim() && `*Email:* ${form.email.trim()}`,
      `*Service:* ${form.service}`,
      form.message.trim() && `*Details:* ${form.message.trim()}`,
    ].filter(Boolean);
    const url = whatsappLink(["Hi Elshadaai-Tech, I'd like to make an enquiry.", "", ...details].join("\n"));

    setWaUrl(url);
    // ("noopener" in the features string would make window.open always return null,
    // so detach the opener manually instead.)
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked → open in this tab
    setSent(true);
  };

  const handleReset = () => {
    setSent(false);
    setForm(EMPTY);
  };

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="container contact__grid">
        {/* Info */}
        <div className="contact__info">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">06</span>Contact
          </p>
          <h2 id="contact-title" className="h2 contact__title" data-reveal style={{ "--d": 1 }}>
            Let's <span className="serif">talk.</span>
          </h2>
          <p className="lead" data-reveal style={{ "--d": 2 }}>
            Drop by the store, call us, or send a message and we'll reach you shortly.
          </p>

          <dl className="contact__list" data-reveal style={{ "--d": 3 }}>
            <div className="contact__item">
              <dt className="mono">Store address</dt>
              <dd>
                <address>
                  {BUSINESS.addressLines[0]},<br />
                  {BUSINESS.addressLines[1]}
                </address>
                <a href={BUSINESS.mapsHref} target="_blank" rel="noopener noreferrer" className="contact__action link">
                  Get directions ↗
                </a>
              </dd>
            </div>
            <div className="contact__item">
              <dt className="mono">Phone / WhatsApp</dt>
              <dd>
                <a href={BUSINESS.phoneHref} className="contact__big link">
                  {BUSINESS.phoneDisplay}
                </a>
                <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="contact__action link">
                  Chat on WhatsApp ↗
                </a>
              </dd>
            </div>
            <div className="contact__item">
              <dt className="mono">Email</dt>
              <dd>
                <a href={`mailto:${BUSINESS.email}`} className="contact__big link">
                  {BUSINESS.email}
                </a>
              </dd>
            </div>
            <div className="contact__item">
              <dt className="mono">Working hours</dt>
              <dd>
                {BUSINESS.hoursLabel}
                <span className="contact__status">
                  <span className={`status-dot ${status.open ? "status-dot--open" : ""}`} aria-hidden="true" />
                  {status.label}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <div className={`contact__panel ${highlight ? "is-highlight" : ""}`} data-reveal style={{ "--d": 2 }}>
          {sent ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>Almost done!</h3>
              <p>
                Your message is ready in WhatsApp — just press <strong>send</strong> there and we'll reply during
                business hours.
              </p>
              <div className="contact__success-actions">
                <Button href={waUrl} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp again
                </Button>
                <Button as="button" variant="ghost" onClick={handleReset} icon={null}>
                  Start over
                </Button>
              </div>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-head">
                <h3>Send an enquiry</h3>
                <span className="mono">Reply within the hour*</span>
              </div>

              <div className="form-row">
                <Field label="Your name" name="name" value={form.name} onChange={handleChange} required autoComplete="name" ref={nameRef} />
                <Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" optional />
              </div>
              <Field label="Email address" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" optional />

              <fieldset className="chips">
                <legend className="chips__legend">Service required</legend>
                <div className="chips__list">
                  {serviceOptions.map((o, i) => (
                    <label key={o} className="chip">
                      <input
                        type="radio"
                        name="service"
                        value={o}
                        checked={form.service === o}
                        onChange={handleChange}
                        required={i === 0}
                      />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field
                label="Describe your issue or requirement"
                name="message"
                as="textarea"
                rows={4}
                value={form.message}
                onChange={handleChange}
                optional
              />

              <div className="contact__submit">
                <Button as="button" type="submit" icon={<Arrow />}>
                  Send via WhatsApp
                </Button>
                <p className="mono contact__fine">*During business hours, {BUSINESS.hoursLabel}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
