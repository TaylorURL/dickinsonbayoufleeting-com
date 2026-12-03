// Shared by every icon. Icons are hidden from screen readers because each sits
// inside a control that already has a name.
const BASE = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": "true",
  focusable: "false",
};

const DEFAULT_SIZE = 14;

// Both paths read --arrow-live, so a hovered or focused parent animates the arrow.
export function ArrowRightIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M3 12h17" className="arrow-shaft" />
      <path d="M9 6l6 6-6 6" className="arrow-head" />
    </svg>
  );
}

export function SearchIcon({ size = DEFAULT_SIZE, className }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

export function ArrowUpIcon({ size = DEFAULT_SIZE, className }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function PhoneIcon({ size = 18, className }) {
  return (
    <svg
      {...BASE}
      className={className}
      width={size}
      height={size}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function CheckIcon({ size = 22, className }) {
  return (
    <svg
      {...BASE}
      className={className}
      width={size}
      height={size}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}
