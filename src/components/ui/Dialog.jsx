import { useEffect, useRef } from "react";

const FOCUSABLE = [
  "a[href]",
  "button",
  "input",
  "textarea",
  "select",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Handles Escape, the Tab trap, the scroll lock and giving focus back on close.
 *
 * @returns {object} The ref the panel must carry; the trap covers only its subtree.
 */
export function useDialog({ open, onEscape, lockScroll = false }) {
  const panelRef = useRef(null);
  const returnTo = useRef(null);
  // A ref, so the key listener is bound once and still calls the latest handler.
  const escape = useRef(onEscape);
  escape.current = onEscape;

  useEffect(() => {
    if (!open) return undefined;
    // Read the panel now: by cleanup time it may already be gone.
    const panel = panelRef.current;
    returnTo.current = document.activeElement;
    const { overflow } = document.body.style;
    if (lockScroll) document.body.style.overflow = "hidden";
    return () => {
      if (lockScroll) document.body.style.overflow = overflow;
      const back = returnTo.current;
      if (!back || typeof back.focus !== "function") return;
      // Give focus back only if it was left on the body or in the panel. Something
      // else that took it on close, like a route focusing its main, keeps it.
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

// The name goes on the panel, not the layer: a panel that changes state can't
// promise the ids a layer label points at. Extra props go on the panel.
export function Dialog({
  open,
  onEscape,
  lockScroll = false,
  label,
  labelledBy,
  className = "",
  panelClassName = "",
  onGroundMouseDown,
  scrim = null,
  children,
  ...panel
}) {
  const panelRef = useDialog({ open, onEscape, lockScroll });
  if (!open) return null;
  return (
    <div
      role="presentation"
      onMouseDown={onGroundMouseDown}
      className={`fixed inset-0 z-modal flex ${className}`.trim()}
    >
      {scrim}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-labelledby={labelledBy}
        className={panelClassName}
        {...panel}
      >
        {children}
      </div>
    </div>
  );
}

export default Dialog;
