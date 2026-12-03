// The quote panel lives in the shell, so any control opens it with this event.
export const INQUIRY_OPEN = "inquiry:open";

export function openInquiry(event) {
  if (event) event.preventDefault();
  window.dispatchEvent(new Event(INQUIRY_OPEN));
}
