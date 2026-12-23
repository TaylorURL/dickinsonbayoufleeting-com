// Shared by the inquiry dialog and the contact form, so fields look the same in both.
const CONTROL = [
  "w-full appearance-none rounded-sm border px-4 py-3",
  "font-body text-base text-primary",
  // A transparent outline is always drawn, so focus doesn't shift the field.
  "outline outline-2 outline-offset-2 outline-transparent",
  "transition-[border-color,background-color,outline-color] duration-quick ease-settle",
  "focus-visible:outline-highlight-ring",
].join(" ");

export const FIELD = {
  root: "flex flex-col gap-[6px]",
  full: "col-span-full",
  label: "font-body text-small-strong text-primary",
  hint: "text-faint [text-wrap:balance]",
  input: `${CONTROL} min-h-control-lg`,
  textarea: `${CONTROL} max-h-field min-h-field resize-y [field-sizing:content]`,
  invalid:
    "border-danger bg-danger-soft shadow-[inset_0_0_0_1px_var(--color-danger)]",
  valid: "border-field-border bg-field-surface",
  counter: "flex-none font-body text-micro tabular-nums text-muted",
  // The line under a field keeps its height when empty and holds the hint or the
  // error, never both, so an error doesn't push the page down.
  note: "flex min-h-line items-baseline justify-between gap-4 font-body text-small",
  error: "font-semibold text-danger [text-wrap:pretty]",
};
