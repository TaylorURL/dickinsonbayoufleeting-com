// Shared by the inquiry dialog and the contact form, so fields look the same in both.
const CONTROL = [
  "w-full appearance-none rounded-sm border bg-field-surface px-4 py-3",
  "font-body text-base text-primary",
  // A transparent outline is always drawn, so focus doesn't shift the field.
  "outline outline-2 outline-offset-2 outline-transparent",
  "transition-[border-color,background-color,outline-color] duration-quick ease-settle",
  "focus-visible:outline-highlight-ring",
].join(" ");

export const FIELD = {
  root: "flex flex-col gap-[6px]",
  full: "col-span-full",
  label: "font-body text-micro text-faint",
  hint: "font-body text-small text-faint",
  input: `${CONTROL} min-h-control-lg`,
  textarea: `${CONTROL} max-h-field min-h-field resize-y [field-sizing:content]`,
  invalid: "border-danger bg-danger-soft",
  valid: "border-field-border",
  counter: "self-end font-mono text-code tabular-nums text-muted",
  // The error line keeps its height when empty, so an error doesn't push the page down.
  error: "min-h-line font-body text-small text-danger",
};
