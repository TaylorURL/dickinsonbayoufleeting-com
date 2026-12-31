import { INQUIRY_FIELDS } from "../../constants/inquiries/InquiryFormConstants";

// Shown after a failed submit when two or more fields need work, with a link to each.
function InquiryErrorSummary({ idPrefix, errors }) {
  const failing = INQUIRY_FIELDS.filter((field) => errors[field.key]);
  if (failing.length < 2) return null;
  return (
    <div
      role="alert"
      className="flex flex-col gap-1 rounded-sm border border-danger bg-danger-soft px-4 pb-1 pt-3"
    >
      <p className="m-0 font-condensed text-h5 text-primary [overflow-wrap:anywhere]">
        {failing.length} fields still need something.
      </p>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 p-0">
        {failing.map((field) => (
          <li key={field.key}>
            <a
              href={`#${idPrefix}-${field.key}`}
              className="inline-flex min-h-control-md items-center rounded-sm text-small-strong text-danger underline underline-offset-4 transition-[color,background-color,border-color,transform,opacity] duration-quick ease-settle hover:text-primary focus-visible:shadow-focus focus-visible:outline-none"
            >
              {field.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InquiryErrorSummary;
