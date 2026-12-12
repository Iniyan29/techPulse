import { useScrollProgress } from "../hooks/useReveal";
import "./About.css";

const statement =
  "Elsahdaai-Tech is Gummidipundi's neighbourhood tech workshop. We sell, service and support the machines that keep homes and businesses running — with certified technicians, genuine parts, and honest quotes you approve before we lift a screwdriver.";

// Words rendered in the serif voice for emphasis
const emphasis = new Set(["neighbourhood", "genuine", "honest"]);

const principles = [
  { title: "Same-day repairs", desc: "Most laptop and desktop repairs are diagnosed and completed the same day." },
  { title: "Genuine parts & licences", desc: "Authorised dealer for all major brands. Full software activation guaranteed." },
  { title: "Itemised quotes", desc: "A clear quote with no hidden charges — nothing starts until you approve it." },
  { title: "90-day warranty", desc: "Every repair and build is tested, cleaned, and covered after delivery." },
];

export default function About() {
  const words = statement.split(" ");
  const ref = useScrollProgress(
    (p, el) => el.style.setProperty("--p", (p * (words.length + 6)).toFixed(2)),
    { start: 0.9, end: 0.55 }
  );

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">01</span>The workshop
          </p>

          <h2 id="about-title" className="sr-only">About TechPulse</h2>
          <p className="about__statement" ref={ref}>
            {words.map((w, i) => (
              <span
                key={i}
                className={`about__word ${emphasis.has(w.replace(/[^a-z]/gi, "")) ? "serif" : ""}`}
                style={{ "--i": i }}
              >
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <ol className="about__principles">
          {principles.map((p, i) => (
            <li key={p.title} className="about__principle" data-reveal style={{ "--d": i }}>
              <span className="about__principle-idx mono">/0{i + 1}</span>
              <h3 className="about__principle-title">{p.title}</h3>
              <p className="about__principle-desc">{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
