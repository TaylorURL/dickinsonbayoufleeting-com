import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function ChevronDownIcon({ className = "" }) {
  return (
    <svg
      {...BASE}
      className={className}
      width={DEFAULT_SIZE}
      height={DEFAULT_SIZE}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
