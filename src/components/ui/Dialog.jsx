import { useDialog } from "../../hooks/ui/useDialog";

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
