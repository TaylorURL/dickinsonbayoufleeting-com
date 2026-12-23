import { BASE, DEFAULT_SIZE } from "../../constants/ui/IconConstants";

export function MenuIcon({ size = DEFAULT_SIZE }) {
  return (
    <svg {...BASE} width={size} height={size}>
      <path d="M4 12h16" />
      <path d="M4 6h16" />
      <path d="M4 18h16" />
    </svg>
  );
}
