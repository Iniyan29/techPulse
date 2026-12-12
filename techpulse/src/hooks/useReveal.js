import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/business";

/**
 * One page-wide observer for scroll-triggered entrances.
 * Mark any element with `data-reveal` (optionally `="mask"` / `="fade"`) and an
 * optional `--d` stagger index. When it enters the viewport it receives `data-in`.
 * An attribute is used instead of a class so React re-renders never strip it.
 * A MutationObserver picks up elements mounted later (e.g. filtered products).
 */
export function useRevealObserver() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const track = (el) => (reduce ? el.setAttribute("data-in", "") : io.observe(el));
    const scan = (root) => {
      if (root.matches?.("[data-reveal]:not([data-in])")) track(root);
      root.querySelectorAll?.("[data-reveal]:not([data-in])").forEach(track);
    };

    scan(document.body);
    const mo = new MutationObserver((muts) =>
      muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n)))
    );
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/**
 * Calls `onProgress(p)` (0 → 1) as the element travels through the viewport.
 * `start`/`end` are viewport fractions for the element's top edge.
 * Runs in rAF, never triggers React renders.
 */
export function useScrollProgress(onProgress, { start = 0.85, end = 0.25 } = {}) {
  const ref = useRef(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      cb.current(1, el);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start;
      const to = vh * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      cb.current(p, el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [start, end]);

  return ref;
}
