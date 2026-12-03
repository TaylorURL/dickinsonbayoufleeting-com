import { CheckIcon } from "./CheckIcon";

// Shared by the contact page form and the inquiry dialog, so both confirm the same way.
function Confirmation({ phone, className = "" }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`inline-flex h-control-lg w-control-lg animate-rise-1 items-center justify-center rounded-sm bg-highlight text-on-highlight motion-reduce:animate-none ${className}`.trim()}
      >
        <CheckIcon size={22} />
      </span>
      <h3 className="m-0 text-h4 text-primary">We have your note.</h3>
      <p className="m-0 max-w-prose-tight text-base text-secondary">
        Someone will get back to you inside one business day. If your timeline
        is tighter than that, please call {phone}. The on-call line is always
        answered.
      </p>
    </>
  );
}

export default Confirmation;
