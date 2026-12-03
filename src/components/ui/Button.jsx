import { Link } from "../routes/Link";
import { ArrowRightIcon } from "./ArrowRightIcon";

// Use `primary` on one button per band: it is the only filled control, so two
// of them compete.
const BASE = [
  "group relative isolate inline-flex items-center justify-center gap-2",
  "hover:[--arrow-live:1] focus-visible:[--arrow-live:1]",
  "select-none whitespace-nowrap",
  "rounded-sm border no-underline",
  "font-body text-small-strong",
  "transition-[background-color,color,border-color,box-shadow] duration-quick ease-settle",
  "focus-visible:shadow-focus focus-visible:outline-none",
  "disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40",
].join(" ");

// Padding, not a fixed height, makes the 48px and 40px control heights.
const SIZE = {
  lg: "px-6 py-3",
  sm: "px-4 py-2",
};

const VARIANT = {
  primary:
    "border-highlight bg-highlight text-on-highlight hover:border-highlight-hover hover:bg-highlight-hover",
  ghost:
    "border-border-strong bg-transparent text-primary hover:border-highlight hover:bg-layer-1 active:bg-layer-2",
  inline:
    "border-border bg-transparent text-primary hover:border-border-strong hover:bg-layer-1 active:bg-layer-2",
};

const ARROW = "flex-none";

function Button({
  variant = "ghost",
  size = "lg",
  to,
  href,
  arrow,
  className = "",
  children,
  ...rest
}) {
  // The inline rank gets no arrow by default; an arrow would make it louder.
  const marked = arrow ?? variant !== "inline";
  const classes = [BASE, SIZE[size], VARIANT[variant], className]
    .filter(Boolean)
    .join(" ");

  const body = (
    <>
      {children}
      {marked ? <ArrowRightIcon className={ARROW} /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {body}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {body}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {body}
    </button>
  );
}

export default Button;
