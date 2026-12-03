import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

// Both paths read --arrow-live, so a hovered or focused parent animates the
// arrow.
export function ArrowRightIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M3 12h17" className="arrow-shaft" />
      <path d="M9 6l6 6-6 6" className="arrow-head" />
    </svg>
  );
}
