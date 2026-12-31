import { clickId, trackInquiry } from "../tracking/GoogleTrackingService";

const INQUIRY_ENDPOINT =
  "https://gujgtjqqurildqurpffh.supabase.co/functions/v1/inquiry-service";

// Without a timeout the button could say "Sending" forever.
const INQUIRY_TIMEOUT_MS = 15000;

// Throws unless the inquiry was delivered, so the form never shows a false success.
export async function submitInquiry(data) {
  const response = await fetch(INQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // clickId lets a later lease be matched to its Google ad. The service
    // ignores it until a column exists to store it.
    body: JSON.stringify({ ...data, clickId: clickId() }),
    signal: AbortSignal.timeout
      ? AbortSignal.timeout(INQUIRY_TIMEOUT_MS)
      : undefined,
  });
  if (!response.ok) throw new Error("Inquiry submission failed");
  // Counted only after a successful send, and only here, so neither form tracks on its own.
  trackInquiry(data);
}
