import { BUSINESS } from "../lib/business";
import { PulseMark } from "./ui";
import "./Footer.css";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#how", label: "Process" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = ["Hardware Repair", "Custom PC Builds", "Data Recovery", "Network & Servers", "Software Licensing"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <p className="footer__pitch">
            Have a device that needs <span className="serif">attention?</span>
          </p>
          <a href="#contact" className="footer__pitch-link">
            Start an enquiry <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="footer__cols">
          <div className="footer__brand">
            <a href="#top" className="footer__logo">
              <PulseMark size={18} /> TechPulse
            </a>
            <p>Software & hardware solutions — sales, service and support under one roof.</p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__head mono">Explore</h2>
            <ul>
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__head mono">Services</h2>
            <ul>
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="link">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__head mono">Visit</h2>
            <address>
              {BUSINESS.addressLines[0]},<br />
              {BUSINESS.addressLines[1]}
            </address>
            <ul>
              <li>
                <a href={BUSINESS.phoneHref} className="link">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`} className="link">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="footer__hours">{BUSINESS.hoursLabel}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        Tech<span className="serif">Pulse</span>
      </div>

      <div className="container footer__bottom mono">
        <p>© {new Date().getFullYear()} TechPulse. All rights reserved.</p>
        <p>Gummidipundi, Tamil Nadu</p>
        <a href="#top" className="link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
