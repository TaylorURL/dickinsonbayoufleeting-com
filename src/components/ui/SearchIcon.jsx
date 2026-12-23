import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function SearchIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
