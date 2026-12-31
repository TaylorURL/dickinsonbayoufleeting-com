import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";

const MESSAGE_MIN_CHARS = 5;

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
