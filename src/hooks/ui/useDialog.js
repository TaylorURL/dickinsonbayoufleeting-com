import { useEffect, useRef } from "react";

const FOCUSABLE = [
  "a[href]",
  "button",
  "input",
  "textarea",
  "select",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

// Dialogs can overlap and close in any order, so the first lock saves the page's
// overflow and only the last release restores it.
let scrollLocks = 0;
let pageOverflow = "";

function lockPageScroll() {
  if (scrollLocks === 0) {
    pageOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;
}

function releasePageScroll() {
  scrollLocks -= 1;
  if (scrollLocks === 0) document.body.style.overflow = pageOverflow;
}

/**
 * Handles Escape, the Tab trap, the scroll lock and giving focus back on close.
 *
 * @returns {object} The ref the panel must carry; the trap covers only its subtree.
 */
export function useDialog({ open, onEscape, lockScroll = false }) {
  const panelRef = useRef(null);
  const returnTo = useRef(null);
  // A ref, so the key listener is bound once and still calls the latest
  // handler.
  const escape = useRef(onEscape);
  escape.current = onEscape;

  useEffect(() => {
    if (!open) return undefined;
    // Read the panel now: by cleanup time it may already be gone.
    const panel = panelRef.current;
    returnTo.current = document.activeElement;
    if (lockScroll) lockPageScroll();
    return () => {
      if (lockScroll) releasePageScroll();
      const back = returnTo.current;
      if (!back || typeof back.focus !== "function") return;
      // Give focus back only if it was left on the body or in the panel;
      // otherwise whatever took it keeps it.
      const active = document.activeElement;
      const orphaned = !active || active === document.body;
      if (!orphaned && panel && !panel.contains(active)) return;
      back.focus();
    };
  }, [open, lockScroll]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        escape.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const list = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(
        (el) => !el.disabled && el.getAttribute("aria-hidden") !== "true",
      );
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return panelRef;
}
