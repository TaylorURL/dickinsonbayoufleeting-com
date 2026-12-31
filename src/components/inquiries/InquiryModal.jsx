import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import InquiryFields from "./InquiryFields";
import InquiryErrorSummary from "./InquiryErrorSummary";
import Button from "../ui/Button";
import { CloseIcon } from "../ui/CloseIcon";
import Confirmation from "../ui/Confirmation";
import { Dialog } from "../ui/Dialog";
import { FIELD } from "../../constants/themes/FieldStyleConstants";
import { MESSAGE_CAP } from "../../constants/inquiries/InquiryFormConstants";
import { useInquiryForm } from "../../hooks/inquiries/useInquiryForm";

// The panel animates in; focusing before it lands scrolls to a moving field.
const FOCUS_SETTLE_MS = 40;
const FORM_ID = "inqForm";

const PANEL =
  "relative flex max-h-[calc(100dvh-theme(spacing.10))] w-[min(640px,100%)] animate-rise flex-col gap-6 overflow-y-auto overscroll-contain rounded-sm border border-border bg-surface p-5 xs:p-7 motion-reduce:animate-none";

function InquiryModal({ open, yard, onClose, onUnsentChange }) {
  const title = yard ? `${yard} Lease Inquiry` : "Lease Inquiry";
  const firstFieldRef = useRef(null);
  const discardRef = useRef(null);
  const sentRef = useRef(null);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);
  const {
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
  } = useInquiryForm({ formId: FORM_ID });

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => {
      firstFieldRef.current && firstFieldRef.current.focus();
    }, FOCUS_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [open]);

  // Each opening starts clean, before it paints.
  useLayoutEffect(() => {
    if (open) reset(yard ? `About the ${yard} yard: ` : "");
  }, [open, yard, reset]);

  const unsent = open && hasContent && !submitted;
  useLayoutEffect(() => {
    onUnsentChange(unsent);
  }, [unsent, onUnsentChange]);

  useEffect(() => {
    if (confirmingDiscard) discardRef.current?.focus();
  }, [confirmingDiscard]);

  // The form leaves with the send button, so focus goes to what replaced it.
  useEffect(() => {
    if (submitted) sentRef.current?.focus();
  }, [submitted]);

  // Ask before closing over unsent text: the note is the only copy.
  function requestClose() {
    if (hasContent && !submitted) {
      setConfirmingDiscard(true);
      return;
    }
    resetAndClose();
  }

  function resetAndClose() {
    setConfirmingDiscard(false);
    onClose();
  }

  // Sending answers the discard question: the note can no longer be called back.
  function send(event) {
    setConfirmingDiscard(false);
    submit(event);
  }

  // While the discard question is up, Escape means "keep editing".
  function onEscape() {
    if (submitting) return;
    if (confirmingDiscard) {
      setConfirmingDiscard(false);
      return;
    }
    requestClose();
  }

  return (
    <Dialog
      open={open}
      onEscape={onEscape}
      label={title}
      className="items-center justify-center gap-0 p-5"
      panelClassName={PANEL}
      scrim={
        // A real button, so the keyboard can close the dialog too.
        <button
          type="button"
          onClick={!submitting ? requestClose : undefined}
          disabled={submitting}
          aria-label="Close Lease Inquiry"
          className="absolute inset-0 animate-arrive appearance-none border-0 bg-overlay-scrim transition-opacity duration-quick ease-settle hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-highlight disabled:cursor-not-allowed motion-reduce:animate-none"
        />
      }
    >
      {confirmingDiscard ? (
        // Sticky, so the question stays in view wherever the panel is scrolled.
        <div
          ref={discardRef}
          tabIndex={-1}
          role="alertdialog"
          aria-label="Discard Note"
          className="sticky -top-5 z-overlay -mx-5 -mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-danger bg-surface px-5 py-4 outline-none xs:-top-7 xs:-mx-7 xs:-mt-7 xs:px-7"
        >
          <p className="m-0 font-condensed text-h5 text-primary">
            Discard this note?
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setConfirmingDiscard(false)}>
              Keep Editing
            </Button>
            <Button variant="primary" onClick={resetAndClose}>
              Discard
            </Button>
          </div>
        </div>
      ) : null}

      {!submitted && (
        <form onSubmit={send} noValidate className="flex flex-col gap-6">
          <header className="flex items-start justify-between gap-5">
            <div className="flex min-w-0 flex-col gap-3">
              <h2 className="m-0 text-h3 text-primary">{title}</h2>
              <p className="m-0 font-body text-base text-secondary">
                Tell us the footprint you need and the reach your tow runs. We
                send terms inside one business day.
              </p>
              <p className="m-0 font-body text-small text-faint">
                All fields are required.
              </p>
            </div>
            <button
              type="button"
              onClick={requestClose}
              disabled={submitting}
              aria-label="Close Lease Inquiry"
              className="-mr-2 -mt-2 inline-flex h-control-md w-control-md flex-none items-center justify-center rounded-sm bg-transparent text-faint transition-colors duration-quick ease-settle hover:enabled:text-primary focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CloseIcon size={22} />
            </button>
          </header>

          {attempted ? (
            <InquiryErrorSummary idPrefix={FORM_ID} errors={errors} />
          ) : null}

          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-5 gap-y-6 xs:grid-cols-2">
            <InquiryFields
              idPrefix={FORM_ID}
              values={values}
              errors={errors}
              shown={showError}
              onChange={change}
              onBlur={blur}
              readOnly={submitting}
              firstFieldRef={firstFieldRef}
              counter={
                <span aria-live="polite" className={FIELD.counter}>
                  {values.message.length} / {MESSAGE_CAP}
                </span>
              }
            />
          </div>

          <div className="flex flex-col gap-4">
            {submitError ? (
              <p
                role="alert"
                className="m-0 rounded-sm border border-danger bg-danger-soft px-4 py-3 text-base font-semibold text-danger"
              >
                {submitError}
              </p>
            ) : null}
            <div className="grid grid-cols-2 gap-3 xs:flex xs:justify-end">
              <Button href={telHref()}>Call Instead</Button>
              <Button
                variant="ghost"
                disabled={submitting}
                onClick={requestClose}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                type="submit"
                disabled={submitting}
                className="order-first col-span-2 disabled:opacity-80 xs:order-none"
              >
                {submitting ? "Sending…" : "Send Request"}
              </Button>
            </div>
          </div>
        </form>
      )}

      {submitted && (
        <div
          ref={sentRef}
          tabIndex={-1}
          role="status"
          className="relative flex animate-rise flex-col items-start gap-4 outline-none motion-reduce:animate-none"
        >
          <Confirmation phone={PHONE_NUMBER} />
          <Button variant="primary" onClick={resetAndClose}>
            Close
          </Button>
        </div>
      )}
    </Dialog>
  );
}

export default InquiryModal;
