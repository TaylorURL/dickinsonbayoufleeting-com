import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function ArrowRightIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
