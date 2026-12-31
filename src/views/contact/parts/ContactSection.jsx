import { useEffect, useRef } from "react";
import { PHONE_NUMBER } from "../../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../../utils/contact/ContactLinkUtility";
import { AERIAL_CREDIT } from "../../../constants/facilities/AerialConstants";
import { HOURS } from "../../../constants/hours/HoursConstants";
import InquiryFields from "../../../components/inquiries/InquiryFields";
import InquiryErrorSummary from "../../../components/inquiries/InquiryErrorSummary";
import Button from "../../../components/ui/Button";
import Confirmation from "../../../components/ui/Confirmation";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { FIELD } from "../../../constants/themes/FieldStyleConstants";
import { MESSAGE_CAP } from "../../../constants/inquiries/InquiryFormConstants";
import { useInquiryForm } from "../../../hooks/inquiries/useInquiryForm";

const FORM_ID = "contactForm";

const PANEL =
  "rounded-sm border border-border-strong bg-surface p-5 md:p-7 md:col-span-6 md:col-start-7 md:row-start-1";

// From 1240px the form rises over the water side of the page header, so its
// first fields sit beside the heading.
const RISEN = "xl:mt-[calc(80px-var(--plate-page))]";

function Hours() {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="m-0 text-h4 text-primary">Hours</h2>
      <dl className="m-0 border-t border-primary">
        {HOURS.map((hours) => (
          <div
            key={hours.id}
            className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-5 border-b border-border py-3 text-base"
          >
            <dt className="text-faint">{hours.label}</dt>
            <dd className="m-0 text-primary">{hours.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ContactSection() {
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
  } = useInquiryForm({ formId: FORM_ID });
  const sent = useRef(null);

  // The note is far shorter than the form it replaces, so on a phone it would
  // land above the screen.
  useEffect(() => {
    if (!submitted) return;
    sent.current.focus({ preventScroll: true });
    sent.current.scrollIntoView({ block: "nearest" });
  }, [submitted]);

  // The error list arrives above the field that was given focus and pushes it
  // down, under the call bar on a phone.
  useEffect(() => {
    const field = document.activeElement;
    if (attempted && field?.id.startsWith(FORM_ID)) {
      field.scrollIntoView({ block: "center" });
    }
  }, [attempted]);

  const phoneHref = telHref();

  return (
    <Section id="contact" aria-label="Contact" className="pt-7 md:pt-9">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-12 md:gap-x-grid-gutter">
        {submitted ? (
          <div
            ref={sent}
            tabIndex={-1}
            role="status"
            className={`flex scroll-mt-anchor animate-rise flex-col items-start justify-center gap-4 outline-none motion-reduce:animate-none ${PANEL}`}
          >
            <Confirmation phone={PHONE_NUMBER} />
            <div className="flex w-full flex-col gap-3 pt-2 xs:w-auto xs:flex-row">
              <Button href={phoneHref}>Call {PHONE_NUMBER}</Button>
              <Button href="#before-you-call">What to Have Ready</Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            aria-label="Quote Request"
            aria-busy={submitting}
            className={`flex flex-col gap-5 ${PANEL} ${RISEN}`}
          >
            <div className="flex flex-col gap-2">
              <h2 className="m-0 text-h3 text-primary">Send a Note</h2>
              <p className="m-0 text-base text-secondary">
                Tell us the footprint you need and the reach your tow runs. We
                send terms inside one business day. All fields are required.
              </p>
              <noscript>
                <p className="m-0 text-base font-semibold text-primary">
                  This form needs JavaScript to send. Call{" "}
                  <a href={phoneHref} className="text-primary">
                    {PHONE_NUMBER}
                  </a>{" "}
                  instead.
                </p>
              </noscript>
            </div>

            {attempted ? (
              <InquiryErrorSummary idPrefix={FORM_ID} errors={errors} />
            ) : null}

            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-5 gap-y-6 [text-wrap:pretty] xs:grid-cols-2">
              <InquiryFields
                idPrefix={FORM_ID}
                values={values}
                errors={errors}
                shown={showError}
                onChange={change}
                onBlur={blur}
                readOnly={submitting}
                counter={
                  <span
                    className={`${FIELD.counter} text-right md:min-w-[84px]`}
                  >
                    {values.message.length} / {MESSAGE_CAP}
                  </span>
                }
              />
            </div>

            {submitError ? (
              <div
                role="alert"
                className="flex flex-col items-start gap-3 border border-danger bg-danger-soft p-4 xs:flex-row xs:items-center xs:justify-between"
              >
                <p className="m-0 text-small-strong text-danger">
                  {submitError}
                </p>
                <Button size="sm" href={phoneHref} className="flex-none">
                  Call Instead
                </Button>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 xs:flex-row-reverse xs:items-center xs:justify-between">
              <Button
                variant="primary"
                type="submit"
                disabled={submitting}
                className="w-full disabled:opacity-70 xs:w-auto xs:min-w-[148px]"
              >
                {submitting ? "Sending…" : "Send Request"}
              </Button>
              <p className="m-0 text-small text-faint">
                We do not sell what you send us.
              </p>
            </div>
          </form>
        )}

        <div className="flex flex-col gap-7 md:col-span-6 md:col-start-1 md:row-start-1 xl:pr-7">
          <Hours />
          <figure className="m-0 hidden flex-1 flex-col gap-2 md:flex">
            <div className="relative min-h-[160px] flex-1">
              <img
                src="/images/contact-wharf-960.webp"
                alt="Aerial of a working wharf at Freeport: a barge along the bulkhead and boats in the slip beside it."
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-bottom"
              />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-x-5 text-caption text-faint">
              <span>Freeport waterfront</span>
              <span>{AERIAL_CREDIT}</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}

export default ContactSection;
