import { forwardRef } from "react";

const CONTAINER = "mx-auto w-full max-w-container px-gutter";

// An outline, not a border, so the hairline takes no layout space.
const PANEL =
  "rounded-md bg-surface outline outline-1 -outline-offset-1 outline-border";
export const PANEL_RAISED = `${PANEL} shadow-raise`;

// One gap on the stack, not a margin per block, so the gaps stay equal.
export const BAND = "flex flex-col gap-9";

// content-visibility skips off-screen bands; the stored size keeps the
// scrollbar from jumping when they render.
const SECTION =
  "relative py-band [contain-intrinsic-size:auto_640px] [content-visibility:auto]";

export const MICRO = "font-body text-micro";

export const CODE = "font-mono text-code uppercase";

export const CORNER_TICK = "pointer-events-none absolute h-icon-sm w-icon-sm";

export function Container({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag className={`${CONTAINER} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

// Takes a ref so a band can observe itself. Set `ruled` only when the band
// above has the same surface, or two lines meet at one join.
export const Section = forwardRef(function Section(
  {
    as: Tag = "section",
    surface = "dark",
    ruled = false,
    className = "",
    children,
    ...rest
  },
  ref,
) {
  return (
    <Tag
      ref={ref}
      data-surface={surface}
      className={`${SECTION} ${ruled ? "border-t border-border" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export function Eyebrow({
  as: Tag = "p",
  tone = "strong",
  className = "",
  children,
  ...rest
}) {
  const quiet = tone === "quiet";
  return (
    <Tag
      {...rest}
      className={`m-0 inline-flex items-center gap-3 font-mono text-eyebrow ${
        quiet ? "text-faint" : "text-primary"
      } ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-rule-eyebrow flex-none ${
          quiet ? "bg-border-strong" : "bg-highlight"
        }`}
      />
      {children}
    </Tag>
  );
}

// The lede's top padding lines up the baselines, not the boxes.
export function SectionHead({
  eyebrow,
  eyebrowTone = "strong",
  title,
  subtitle,
  as: Tag = "h2",
  className = "",
  children,
}) {
  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-4 md:grid-cols-12 ${className}`.trim()}
    >
      <div className="flex min-w-0 flex-col items-start gap-5 md:col-span-7">
        {eyebrow ? <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow> : null}
        <Tag className="m-0 min-w-0 text-h2-mobile text-primary md:text-h2">
          {title}
        </Tag>
      </div>
      {subtitle ? (
        <p className="m-0 self-start font-body text-lead-mobile normal-case text-secondary md:col-span-5 md:pt-2 md:text-lead">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
