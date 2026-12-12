import { useRef, useState } from "react";
import "./Testimonials.css";

const testimonials = [
  {
    stars: 5,
    text: "Had my laptop repaired here — screen replacement done in under 3 hours. Clean work, fair price, no upselling. Highly recommend!",
    name: "Rajesh Kumar",
    role: "Small Business Owner",
    initials: "RK",
    topic: "Laptop repair",
  },
  {
    stars: 5,
    text: "Built a custom gaming PC through TechPulse. They guided me on every component choice and delivered a beast of a machine within budget.",
    name: "Arjun",
    role: "Content Creator",
    initials: "AP",
    topic: "Custom PC build",
  },
  {
    stars: 5,
    text: "Data recovery after a failed SSD — I thought everything was lost. Team recovered 95% of my files. Absolute lifesavers for our office.",
    name: "Sunita",
    role: "Chartered Accountant",
    initials: "SM",
    topic: "Data recovery",
  },
];

function Stars({ n }) {
  return (
    <span className="quote__stars" role="img" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
    </span>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabsRef = useRef([]);
  const t = testimonials[active];

  const go = (i, focus = false) => {
    const next = (i + testimonials.length) % testimonials.length;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  };

  const onKeyDown = (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in keys) {
      e.preventDefault();
      go(active + keys[e.key], true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(testimonials.length - 1, true);
    }
  };

  return (
    <section
      id="testimonials"
      className={`testimonials section ${paused ? "is-paused" : ""}`}
      aria-labelledby="testimonials-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      <div className="container testimonials__grid">
        <div className="testimonials__side">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">05</span>Reviews
          </p>
          <h2 id="testimonials-title" className="h2 testimonials__title" data-reveal style={{ "--d": 1 }}>
            What clients <span className="serif">say.</span>
          </h2>

          <div className="testimonials__tabs" role="tablist" aria-label="Client reviews" data-reveal style={{ "--d": 2 }}>
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                ref={(el) => (tabsRef.current[i] = el)}
                role="tab"
                id={`review-tab-${i}`}
                aria-selected={i === active}
                aria-controls="review-panel"
                tabIndex={i === active ? 0 : -1}
                className={`review-tab ${i === active ? "is-active" : ""}`}
                onClick={() => go(i)}
                onKeyDown={onKeyDown}
              >
                <span className="review-tab__avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <span className="review-tab__who">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </span>
                <span className="review-tab__topic mono">{item.topic}</span>
                {i === active && (
                  <span
                    className="review-tab__progress"
                    aria-hidden="true"
                    onAnimationEnd={() => go(active + 1)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div
          className="testimonials__stage"
          id="review-panel"
          role="tabpanel"
          aria-labelledby={`review-tab-${active}`}
          data-reveal
          style={{ "--d": 1 }}
        >
          <span className="testimonials__mark serif" aria-hidden="true">
            “
          </span>
          <figure className="quote" key={active}>
            <Stars n={t.stars} />
            <blockquote className="quote__text serif">
              <p>{t.text}</p>
            </blockquote>
            <figcaption className="quote__cite">
              <span className="quote__line" aria-hidden="true" />
              <span>
                {t.name}, <span className="quote__role">{t.role}</span>
              </span>
            </figcaption>
          </figure>
          <div className="testimonials__nav">
            <span className="mono testimonials__count" aria-hidden="true">
              0{active + 1} / 0{testimonials.length}
            </span>
            <button className="testimonials__arrow" onClick={() => go(active - 1)} aria-label="Previous review">
              ←
            </button>
            <button className="testimonials__arrow" onClick={() => go(active + 1)} aria-label="Next review">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
