import Snowfall from "react-snowfall";
import { prefersReducedMotion } from "../lib/business";

/**
 * Seasonal snowfall over the whole page.
 * Fixed to the viewport, never blocks clicks, sits under the nav bar,
 * and is skipped entirely for visitors who prefer reduced motion.
 */
export default function Snow() {
  if (prefersReducedMotion()) return null;

  const isMobile = window.matchMedia("(max-width: 640px)").matches;

  return (
    <Snowfall
      color="#edebe6"
      snowflakeCount={isMobile ? 60 : 140}
      radius={[0.5, 2.5]}
      speed={[0.4, 1.6]}
      wind={[-0.4, 1.2]}
      opacity={[0.25, 0.8]}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 40,
        pointerEvents: "none",
      }}
    />
  );
}
