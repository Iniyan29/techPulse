/* Small shared primitives: buttons, arrow icon, brand mark, pulse line. */

export function Arrow({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({ as: Tag = "a", variant = "primary", icon = <Arrow />, children, className = "", ...props }) {
  return (
    <Tag className={`btn btn--${variant} ${icon ? "" : "btn--text-only"} ${className}`} {...props}>
      <span className="btn__label">
        <span>{children}</span>
      </span>
      {icon && <span className="btn__icon">{icon}</span>}
    </Tag>
  );
}

export function PulseMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M3 17h7l2-5 3 11 3-15 2 9h9"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The brand's heartbeat line. A static trace plus a travelling signal packet. */
export function PulseLine({ className = "", beatAt = 0.62 }) {
  const w = 1200;
  const x = Math.round(w * beatAt);
  const d = `M0 60 H${x - 70} l12 -5 l10 5 h12 l8 16 l12 -66 l14 74 l9 -24 h12 l10 -6 l9 6 H${w}`;
  return (
    <svg className={`pulse-line ${className}`} viewBox={`0 0 ${w} 120`} preserveAspectRatio="none" aria-hidden="true">
      <path className="pulse-line__trace" d={d} pathLength="1" vectorEffect="non-scaling-stroke" />
      <path className="pulse-line__packet" d={d} pathLength="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
