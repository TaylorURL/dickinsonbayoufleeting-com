import { clickId, trackInquiry } from "../tracking/GoogleTrackingService";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";

// Fields, rules, error text and the send step for both inquiry forms.
export const INQUIRY_FIELDS = [
  {
    key: "firstName",
    label: "First Name",
    autoComplete: "given-name",
  },
  {
    key: "lastName",
    label: "Last Name",
    autoComplete: "family-name",
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
  },
  {
    key: "phone",
    label: "Phone",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    hint: "So somebody can reach back on it.",
  },
  {
    key: "message",
    label: "Tell Us About the Job",
    multiline: true,
    autoComplete: "off",
    hint: "Vessel particulars, timing and port pairs are what we need to quote it.",
  },
];

const MESSAGE_MIN_CHARS = 5;

// Both the field limit and the counter read this, so they always agree.
export const MESSAGE_CAP = 1200;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEVEN_DIGITS = /[0-9]{7,}/;

// Each message says what's wrong and what to type instead.
export function validateInquiry(values) {
  const errors = {};
  if (!values.firstName.trim()) {
    errors.firstName = "Enter a first name so we know who to ask for.";
  }
  if (!values.lastName.trim()) {
    errors.lastName = "Enter a last name.";
  }
  if (!EMAIL.test(values.email)) {
    errors.email =
      "Enter an address with an @ and a domain, like name@company.com.";
  }
  if (!SEVEN_DIGITS.test(values.phone.replace(/[^0-9]/g, ""))) {
    errors.phone = "Enter a phone number with at least seven digits.";
  }
  if (values.message.trim().length < MESSAGE_MIN_CHARS) {
    errors.message = "Say a few words about the job so we can quote it.";
  }
  return errors;
}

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

// What to show when submitInquiry throws. Both messages give the phone number.
export function inquiryErrorMessage(error) {
  return error && error.name === "TimeoutError"
    ? `Nothing came back in time. Try again, or call ${PHONE_NUMBER}.`
    : `That did not send. Try again, or call ${PHONE_NUMBER}.`;
}

// US format up to ten digits; longer numbers get a country code before the last ten.
export function formatPhone(value) {
  const digits = value.replace(/[^0-9]/g, "").slice(0, 15);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length < 11) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `+${digits.slice(0, -10)} (${digits.slice(-10, -7)}) ${digits.slice(-7, -4)}-${digits.slice(-4)}`;
}
