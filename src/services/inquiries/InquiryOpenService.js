// The quote panel lives in the shell, so any control opens it with this event.
export const INQUIRY_OPEN = "inquiry:open";

// `yard` is the name of the yard asked about, when the control is for one.
export function openInquiry(event, yard = "") {
  if (event) event.preventDefault();
  window.dispatchEvent(
    new window.CustomEvent(INQUIRY_OPEN, { detail: { yard } }),
  );
}
