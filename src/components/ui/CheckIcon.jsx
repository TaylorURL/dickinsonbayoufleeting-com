import { BASE } from "../../constants/ui/IconConstants";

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
