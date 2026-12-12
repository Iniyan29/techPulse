import { useEffect, useRef } from "react";
import { BUSINESS } from "../lib/business";
import { PulseMark } from "./ui";
import "./Footer.css";

/** Giant footer wordmark that scales itself to fill the width, whatever the name length. */
function FitWordmark({ children }) {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    const fit = () => {
      const current = parseFloat(getComputedStyle(box).fontSize);
      const ratio = box.clientWidth / text.offsetWidth;
      if (ratio > 0 && Number.isFinite(ratio)) box.style.fontSize = `${current * ratio * 0.96}px`;
    };
    fit();
    document.fonts?.ready.then(fit); // re-measure once the web fonts have loaded
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="footer__wordmark" ref={boxRef} aria-hidden="true">
      <span ref={textRef}>{children}</span>
    </div>
  );
}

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
              <PulseMark size={18} /> Elshadaai-Tech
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

      <FitWordmark>
        Elshadaai<span className="serif">Tech</span>
      </FitWordmark>
      

      <div className="container footer__bottom mono">
        <p>© {new Date().getFullYear()} Elshadaai-Tech. All rights reserved.</p>
        <p>Gummidipundi, Tamil Nadu</p>
        <a href="#top" className="link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
