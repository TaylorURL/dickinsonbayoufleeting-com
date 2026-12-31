import { INQUIRY_FIELDS } from "../../constants/inquiries/InquiryFormConstants";
import { FIELD } from "../../constants/themes/FieldStyleConstants";

// The message box grows with its text. Browsers with field-sizing do it in CSS;
// the fallback forces a layout on every keystroke, so it runs only without it.
const SIZES_ITSELF =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("field-sizing", "content");

function growToFit(el) {
  if (SIZES_ITSELF) return;
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

// Renders into the parent form's grid. `readOnly` holds the fields during a send,
// because the form closes on success and text added by then would be lost.
function InquiryFields({
  idPrefix,
  values,
  errors,
  shown,
  onChange,
  onBlur,
  counter,
  firstFieldRef,
  readOnly,
}) {
  return INQUIRY_FIELDS.map((field) => {
    const invalid = shown(field.key);
    const inputId = `${idPrefix}-${field.key}`;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;
    const hinted = Boolean(field.hint) && !invalid;
    const describedBy = invalid ? errorId : hinted ? hintId : undefined;
    const Tag = field.multiline ? "textarea" : "input";
    return (
      <div
        key={field.key}
        className={`${FIELD.root} ${field.multiline ? FIELD.full : ""}`.trim()}
      >
        <label className={FIELD.label} htmlFor={inputId}>
          {field.label}
        </label>
        <Tag
          id={inputId}
          name={field.key}
          ref={field.key === "firstName" ? firstFieldRef : undefined}
          className={`${field.multiline ? FIELD.textarea : FIELD.input} ${
            invalid ? FIELD.invalid : FIELD.valid
          }`}
          type={field.multiline ? undefined : field.type || "text"}
          rows={field.multiline ? 5 : undefined}
          inputMode={field.inputMode}
          autoComplete={field.autoComplete}
          value={values[field.key]}
          readOnly={readOnly}
          required
          aria-required="true"
          onChange={(event) => {
            if (field.multiline) growToFit(event.target);
            onChange(field.key, event.target.value);
          }}
          onBlur={() => onBlur(field.key)}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={describedBy}
        />
        <div className={FIELD.note}>
          {hinted ? (
            <span className={FIELD.hint} id={hintId}>
              {field.hint}
            </span>
          ) : null}
          <span className={FIELD.error} id={errorId} role="alert">
            {invalid ? errors[field.key] : ""}
          </span>
          {field.multiline ? counter : null}
        </div>
      </div>
    );
  });
}

export default InquiryFields;
