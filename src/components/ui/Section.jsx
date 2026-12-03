import { forwardRef } from "react";

// content-visibility skips off-screen bands; the stored size keeps the
// scrollbar from jumping when they render.
const SECTION =
  "relative py-band [contain-intrinsic-size:auto_640px] [content-visibility:auto]";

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
