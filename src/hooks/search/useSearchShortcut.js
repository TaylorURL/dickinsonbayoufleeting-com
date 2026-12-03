import { useEffect, useRef } from "react";

// A bare "/" typed in a field is text, not a shortcut.
function isTyping(target) {
  if (!target) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

// Cmd/Ctrl+K works even inside a field; "/" doesn't. The callback is read
// through a ref, so the listener is bound once.
export function useSearchShortcut(onOpen) {
  const open = useRef(onOpen);
  open.current = onOpen;

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const onKeyDown = (event) => {
      const pair = (event.metaKey || event.ctrlKey) && event.key === "k";
      const slash = event.key === "/" && !isTyping(event.target);
      if (!pair && !slash) return;
      if (event.altKey) return;
      event.preventDefault();
      open.current?.();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}

// Macs show the command symbol; others show Ctrl.
export function shortcutLabel() {
  if (typeof navigator === "undefined") return "Ctrl K";
  const mac = /Mac|iPhone|iPad|iPod/i.test(
    navigator.platform || navigator.userAgent || "",
  );
  return mac ? "\u2318K" : "Ctrl K";
}
