import { useSyncExternalStore } from "react";
import { currentYear } from "../../utils/time/LocalTimeUtility";

export const YEAR_ID = "footer-year";

// The year needs no live updates: a new one shows on the next render.
const subscribe = () => () => {};

// The page may have been built in an earlier year, so hydration starts from the year
// it carries, which React then replaces with the current one.
function prerenderedYear() {
  if (typeof document === "undefined") return currentYear();
  return Number(document.getElementById(YEAR_ID)?.textContent) || currentYear();
}

export function useCurrentYear() {
  return useSyncExternalStore(subscribe, currentYear, prerenderedYear);
}
