import { useEffect, useRef, useState } from "react";
import { BUSINESS, getOpenStatus } from "../lib/business";
import { Button, PulseMark } from "./ui";
import "./Nav.css";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#how", label: "Process" },
  { href: "#testimonials", label: "Reviews" },
];

export default function Nav({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const status = getOpenStatus();

  // Scroll: solid background, hide-on-scroll-down, reading progress
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Mobile menu: scroll lock, Escape to close, focus trap, focus return
  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("is-locked");
    const menu = menuRef.current;
    const focusables = () => menu.querySelectorAll("a[href], button");
    focusables()[0]?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
      if (e.key !== "Tab") return;
      const items = [toggleRef.current, ...focusables()];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1025px)");
    const onMq = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener("change", onMq);

    return () => {
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`nav ${scrolled ? "nav--scrolled" : ""} ${hidden && !menuOpen ? "nav--hidden" : ""} ${
        menuOpen ? "nav--open" : ""
      }`}
    >
      <div className="nav__bar">
        <a href="#top" className="nav__logo" aria-label="TechPulse — back to top" onClick={close}>
          <span className="nav__logo-mark">
            <PulseMark size={20} />
          </span>
          Elshadaai-Tech
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {links.map((l) => {
              const active = activeSection === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`nav__link ${active ? "nav__link--active" : ""}`}
                    aria-current={active ? "true" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav__aside">
          <a href={BUSINESS.phoneHref} className="nav__phone">
            <span className={`status-dot ${status.open ? "status-dot--open" : ""}`} aria-hidden="true" />
            <span>
              <span className="sr-only">{status.label}. Call </span>
              {BUSINESS.phoneDisplay}
            </span>
          </a>
          <Button href="#contact" className="nav__cta" icon={null}>
            Get a quote
          </Button>
        </div>

        <button
          ref={toggleRef}
          className="nav__toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="nav__toggle-text">{menuOpen ? "Close" : "Menu"}</span>
          <span className="nav__toggle-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <span className="nav__progress" ref={progressRef} aria-hidden="true" />

      <div
        id="mobile-menu"
        ref={menuRef}
        className="nav__menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ol className="nav__menu-list">
            {[...links, { href: "#contact", label: "Contact" }].map((l, i) => (
              <li key={l.href} style={{ "--i": i }}>
                <a href={l.href} onClick={close}>
                  <span className="nav__menu-idx mono">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="nav__menu-foot">
          <p className="nav__menu-status mono">
            <span className={`status-dot ${status.open ? "status-dot--open" : ""}`} aria-hidden="true" />
            {status.label}
          </p>
          <a href={BUSINESS.phoneHref} className="nav__menu-phone">
            {BUSINESS.phoneDisplay}
          </a>
          <a href={`mailto:${BUSINESS.email}`} className="link link--underlined">
            {BUSINESS.email}
          </a>
        </div>
      </div>
    </header>
  );
}
