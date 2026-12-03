import { useCallback, useMemo, useState } from "react";
import {
  MESSAGE_CAP,
  formatPhone,
  inquiryErrorMessage,
  submitInquiry,
  validateInquiry,
} from "../../services/inquiries/InquiryFormService";

// Form state shared by the inquiry dialog and the contact page.

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

/**
 * @param {string} formId Prefix of the field ids; used to focus the first bad field.
 * @param {(values: object) => Promise<void>} onSubmit Throws unless the inquiry
 *   was delivered.
 */
export function useInquiryForm({ formId, onSubmit = submitInquiry }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const errors = useMemo(() => validateInquiry(values), [values]);

  // Errors show after the field is left or a submit is tried, never mid-typing.
  const showError = useCallback(
    (key) => Boolean((attempted || touched[key]) && errors[key]),
    [attempted, touched, errors],
  );

  const change = useCallback((key, raw) => {
    const value =
      key === "phone"
        ? formatPhone(raw)
        : key === "message"
          ? raw.slice(0, MESSAGE_CAP)
          : raw;
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  const blur = useCallback((key) => {
    setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  const submit = useCallback(
    async (event) => {
      event.preventDefault();
      setAttempted(true);
      setSubmitError("");
      const failing = Object.keys(errors);
      if (failing.length) {
        const first = document.getElementById(`${formId}-${failing[0]}`);
        if (first) first.focus();
        return;
      }
      setSubmitting(true);
      try {
        await onSubmit(values);
        setSubmitting(false);
        setSubmitted(true);
      } catch (error) {
        setSubmitting(false);
        setSubmitError(inquiryErrorMessage(error));
      }
    },
    [errors, formId, onSubmit, values],
  );

  const reset = useCallback(() => {
    setValues(EMPTY);
    setTouched({});
    setAttempted(false);
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError("");
  }, []);

  const hasContent = Object.values(values).some((value) => value.trim() !== "");

  return {
    values,
    errors,
    attempted,
    showError,
    change,
    blur,
    submit,
    submitting,
    submitted,
    submitError,
    hasContent,
    reset,
  };
}
