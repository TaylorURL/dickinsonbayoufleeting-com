import { useEffect, useRef, useState } from "react";

// Starts the reveal just before a band enters view, so it's done by the time it's seen.
const DEFAULT_ROOT_MARGIN = "0px 0px 15% 0px";
const DEFAULT_OPTIONS = { threshold: 0, once: true };

// `revealed` starts true when it can't be observed (reduced motion, no
// IntersectionObserver), so content is never left hidden. `once` defaults to true.
export function useReveal(options) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return undefined;
    }

    // Reveal at once if already on screen, to avoid a flash before the first callback.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      setRevealed(true);
      return undefined;
    }

    const merged = { ...DEFAULT_OPTIONS, ...options };
    const rootMargin = merged.rootMargin ?? DEFAULT_ROOT_MARGIN;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (merged.once) observer.unobserve(entry.target);
          } else if (!merged.once) {
            setRevealed(false);
          }
        }
      },
      { threshold: merged.threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, revealed };
}
