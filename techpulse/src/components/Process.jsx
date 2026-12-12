import { useScrollProgress } from "../hooks/useReveal";
import "./Process.css";

const steps = [
  { num: "01", title: "Diagnose", desc: "Free assessment of your device or requirement — walk-in, call, or online inquiry." },
  { num: "02", title: "Quote", desc: "Clear itemized quote with no hidden charges. You approve before any work begins." },
  { num: "03", title: "Execute", desc: "Expert technicians complete the repair or build with genuine parts and software." },
  { num: "04", title: "Deliver", desc: "Fully tested, cleaned, and delivered on time. 90-day warranty on all work." },
];

export default function Process() {
  // Drives the track fill (--p) and lights each step as the line reaches it
  const ref = useScrollProgress(
    (p, el) => {
      el.style.setProperty("--p", p.toFixed(4));
      el.querySelectorAll(".step").forEach((s, i) => {
        s.toggleAttribute("data-lit", p >= i / steps.length + 0.02 || p === 1);
      });
    },
    { start: 0.75, end: 0.6 }
  );

  return (
    <section id="how" className="process section" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">04</span>Our process
          </p>
          <h2 id="process-title" className="h2" data-reveal style={{ "--d": 1 }}>
            From problem to <span className="serif">solution.</span>
          </h2>
          <p className="lead" data-reveal style={{ "--d": 2 }}>
            Simple, transparent, no surprises.
          </p>
        </header>

        <ol className="process__steps" ref={ref}>
          {steps.map((s, i) => (
            <li key={s.num} className="step" data-reveal style={{ "--d": i }}>
              <span className="step__node" aria-hidden="true" />
              <span className="step__num serif" aria-hidden="true">
                {s.num}
              </span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__desc">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
