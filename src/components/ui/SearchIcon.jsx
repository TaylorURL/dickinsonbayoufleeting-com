import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function SearchIcon({ size = DEFAULT_SIZE, className }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}
