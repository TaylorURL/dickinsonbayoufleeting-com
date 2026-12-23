import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function CheckIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
