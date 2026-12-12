import { useEffect, useRef, useState } from "react";
import { getOpenStatus, prefersReducedMotion } from "../lib/business";
import { Button, PulseLine } from "./ui";
import heroImg from "../assets/products/graphics.webp";
import "./Hero.css";

const codeLines = [
  { text: "// System diagnostics", tone: "comment" },
  { text: 'status = "optimal"', tone: "signal" },
  { text: "cpu_temp = 42°C", tone: "value" },
  { text: "ram_usage = 34%", tone: "value" },
  { text: "✓ All systems running", tone: "ok" },
];

const metrics = [
  { val: "RTX 4090", sub: "In stock" },
  { val: "i9-14900K", sub: "Available" },
  { val: "99.8%", sub: "Uptime SLA" },
  { val: "2hr", sub: "Avg repair" },
];

const stats = [
  { to: 1000, format: (n) => n.toLocaleString("en-IN") + "+", label: "Happy clients" },
  { to: 5, format: (n) => `${n} yrs`, label: "Experience" },
  { to: 24, format: (n) => `${n} hr`, label: "Turnaround" },
  { to: 90, format: (n) => `${n}-day`, label: "Warranty on all work" },
];

function CountUp({ to, format, delay = 1400 }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame;
    const duration = 1600;
    setN(0);
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setN(Math.round(to * (1 - Math.pow(1 - t, 4))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [to, delay]);
  return format(n);
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const mediaRef = useRef(null);
  const status = getOpenStatus();

  // Readout "types" in after the entrance
  useEffect(() => {
    if (prefersReducedMotion()) return setVisibleLines(codeLines.length);
    const timers = codeLines.map((_, i) => setTimeout(() => setVisibleLines(i + 1), 1500 + i * 280));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Gentle parallax on the photograph
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2 && mediaRef.current) {
        mediaRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0) scale(1.08)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__meta mono">
          <span className="hero__meta-item">
            <span className="hero__meta-key">Sales · Service · Support</span>
          </span>
          <span className="hero__meta-item hero__meta-item--status">
            <span className={`status-dot ${status.open ? "status-dot--open" : ""}`} aria-hidden="true" />
            Gummidipundi, TN — {status.label}
          </span>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-title">
              <span className="hero__line">
                <span>Your tech,</span>
              </span>
              <span className="hero__line">
                <span className="serif">perfectly</span>
              </span>
              <span className="hero__line">
                <span>
                  <span className="serif">tuned</span>
                  <span className="hero__title-dot">.</span>
                </span>
              </span>
            </h1>

            <p className="hero__sub">
              Premium computer hardware sales, software licensing, repairs, and IT support — all under one roof.
              Fast, reliable, and built to last.
            </p>

            <div className="hero__actions">
              <Button href="#products">Explore products</Button>
              <Button href="#contact" variant="ghost">
                Book a service
              </Button>
            </div>
          </div>

          <figure className="hero__visual">
            <div className="hero__frame">
              <img
                ref={mediaRef}
                src={heroImg}
                alt="Inside a custom-built PC: graphics card and liquid cooling lit in blue and red"
                className="hero__img photo"
                width="1400"
                height="1080"
                fetchPriority="high"
              />
              <span className="hero__corner hero__corner--tl" aria-hidden="true" />
              <span className="hero__corner hero__corner--br" aria-hidden="true" />
            </div>

            <figcaption className="hero__readout" aria-label="Workshop readout">
              <div className="hero__readout-head mono">
                <span>TP-DIAG</span>
                <span className="hero__readout-live">
                  <span className="status-dot status-dot--open" aria-hidden="true" /> Live
                </span>
              </div>
              <div className="hero__code mono">
                {codeLines.map((line, i) => (
                  <div
                    key={line.text}
                    className={`hero__code-line hero__code-line--${line.tone} ${i < visibleLines ? "is-on" : ""}`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>
              <dl className="hero__metrics">
                {metrics.map((m) => (
                  <div key={m.val} className="hero__metric">
                    <dt className="mono">{m.sub}</dt>
                    <dd>{m.val}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </div>
      </div>

      <PulseLine className="hero__pulse" />

      <div className="container">
        <dl className="hero__stats">
          {stats.map((s, i) => (
            <div key={s.label} className="hero__stat" style={{ "--i": i }}>
              <dt className="hero__stat-label mono">{s.label}</dt>
              <dd className="hero__stat-num">
                <CountUp to={s.to} format={s.format} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
