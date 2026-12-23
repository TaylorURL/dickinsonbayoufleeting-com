import { Link } from "../routes/Link";

// Use `primary` on one button per band: it is the only filled control, so two
// of them compete.
const BASE = [
  "relative inline-flex min-h-control-md items-center justify-center gap-2",
  "select-none whitespace-nowrap",
  "rounded-sm border no-underline",
  "font-body text-small-strong",
  "transition-[background-color,color,border-color,box-shadow] duration-quick ease-settle",
  "focus-visible:shadow-focus focus-visible:outline-none",
  "disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40",
].join(" ");

const SIZE = {
  lg: "min-h-control-lg px-6",
  sm: "px-4",
};

const VARIANT = {
  primary:
    "border-highlight bg-highlight text-on-highlight hover:border-highlight-hover hover:bg-highlight-hover hover:text-on-highlight",
  ghost:
    "border-border-strong bg-transparent text-primary hover:border-highlight hover:bg-layer-1 active:bg-layer-2",
};

function Button({
  variant = "ghost",
  size = "lg",
  to,
  href,
  className = "",
  children,
  ...rest
}) {
  const classes = [BASE, SIZE[size], VARIANT[variant], className]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
