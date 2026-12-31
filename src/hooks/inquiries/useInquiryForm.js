import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { MESSAGE_CAP } from "../../constants/inquiries/InquiryFormConstants";
import {
  formatPhone,
  inquiryErrorMessage,
  validateInquiry,
} from "../../utils/inquiries/InquiryFormUtility";
import { submitInquiry } from "../../services/inquiries/InquiryFormService";

// Form state shared by the inquiry dialog and the contact page.

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function clean(key, raw) {
  if (key === "phone") return formatPhone(raw);
  return key === "message" ? raw.slice(0, MESSAGE_CAP) : raw;
}

/**
 * @param {string} formId Prefix of the field ids; used to focus the first bad field.
 */
export function useInquiryForm({ formId }) {
  const [values, setValues] = useState(EMPTY);
  // What the note opened with, so untouched text never counts as a draft.
  const [startNote, setStartNote] = useState("");
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // Counts resets, so a send that ends after one leaves the new note alone.
  const resets = useRef(0);

  // The note a yard's button opens with says nothing about the job, so on its
  // own it is still an empty message.
  const errors = useMemo(
    () =>
      validateInquiry(
        values.message.trim() === startNote.trim()
          ? { ...values, message: "" }
          : values,
      ),
    [values, startNote],
  );

  // Errors show after the field is left or a submit is tried, never mid-typing.
  const showError = useCallback(
    (key) => Boolean((attempted || touched[key]) && errors[key]),
    [attempted, touched, errors],
  );

  const change = useCallback((key, raw) => {
    const value = clean(key, raw);
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  // A prerendered form can be typed into before this runs, and the first render
  // after it would blank those fields. Before paint, so nothing can come between.
  useLayoutEffect(() => {
    const typed = Object.keys(EMPTY).flatMap((key) => {
      const raw = document.getElementById(`${formId}-${key}`)?.value;
      return raw ? [[key, clean(key, raw)]] : [];
    });
    if (typed.length) {
      setValues((prev) => ({ ...prev, ...Object.fromEntries(typed) }));
    }
  }, [formId]);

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
      const startedAt = resets.current;
      try {
        await submitInquiry(values);
        if (startedAt !== resets.current) return;
        setSubmitting(false);
        setSubmitted(true);
      } catch (error) {
        if (startedAt !== resets.current) return;
        setSubmitting(false);
        setSubmitError(inquiryErrorMessage(error));
      }
    },
    [errors, formId, values],
  );

  const reset = useCallback((note = "") => {
    resets.current += 1;
    setValues({ ...EMPTY, message: note });
    setStartNote(note);
    setTouched({});
    setAttempted(false);
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError("");
  }, []);

  const hasContent = Object.entries(values).some(
    ([key, value]) =>
      value.trim() !== (key === "message" ? startNote.trim() : ""),
  );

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
