import { BUSINESS } from "../lib/business";
import { Button, PulseLine } from "./ui";
import "./CtaBanner.css";

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export default function CtaBanner() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <PulseLine className="cta__pulse" beatAt={0.5} />
      <div className="container cta__inner">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__idx">→</span>Get started
        </p>
        <h2 id="cta-title" className="cta__title" data-reveal style={{ "--d": 1 }}>
          Ready to fix <br />
          or <span className="serif">upgrade?</span>
        </h2>
        <div className="cta__row">
          <p className="lead" data-reveal style={{ "--d": 2 }}>
            Walk in, call, or fill the form below — we'll get back to you within the hour during business hours.
          </p>
          <div className="cta__actions" data-reveal style={{ "--d": 3 }}>
            <Button href={BUSINESS.phoneHref} icon={<PhoneIcon />}>
              Call {BUSINESS.phoneDisplay}
            </Button>
            <Button href={BUSINESS.whatsappHref} variant="ghost" target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </Button>
            <a href="#contact" className="cta__message link link--underlined">
              Send a message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
