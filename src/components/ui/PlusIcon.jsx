import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function PlusIcon({ size = DEFAULT_SIZE, className = "" }) {
  return (
    <svg {...BASE} className={className} width={size} height={size}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
