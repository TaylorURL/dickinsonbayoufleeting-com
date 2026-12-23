import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function CloseIcon({ size = DEFAULT_SIZE }) {
  return (
    <svg {...BASE} width={size} height={size}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
