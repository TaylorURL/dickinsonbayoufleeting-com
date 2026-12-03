import { useEffect } from "react";

const RIPPLE_LIFETIME_MS = 400;

// The ripple layer sits above everything and ignores clicks, so overflow:
// hidden can't clip it. Its color comes from the band under the cursor.
export function useClickRipple() {
  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    const layer = document.createElement("div");
    layer.className =
      "fixed inset-0 z-pointer pointer-events-none [contain:strict]";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);

    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    const inkUnder = (x, y) => {
      const band = document
        .elementFromPoint(x, y)
        ?.closest("[data-surface],[data-theme]");
      if (!band) return null;
      const ink = getComputedStyle(band)
        .getPropertyValue("--color-highlight")
        .trim();
      return ink || null;
    };

    const onPointerDown = (event) => {
      if (still?.matches || event.button !== 0) return;
      const ripple = document.createElement("span");
      ripple.className =
        "click-ripple absolute h-3 w-3 -ml-[6px] -mt-[6px] border border-highlight opacity-[0.85] animate-click-ripple";
      const ink = inkUnder(event.clientX, event.clientY);
      if (ink) ripple.style.borderColor = ink;
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      // animationend doesn't fire in a background tab, so a timer also removes the ripple.
      const sweep = window.setTimeout(
        () => ripple.remove(),
        RIPPLE_LIFETIME_MS,
      );
      ripple.addEventListener("animationend", () => {
        window.clearTimeout(sweep);
        ripple.remove();
      });
      layer.appendChild(ripple);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      layer.remove();
    };
  }, []);
}
