// Fixed to en-US so the browser prints the same "$4,100" the build wrote;
// other locales group digits differently and break hydration.
const RATE = new Intl.NumberFormat("en-US");

export function rate(price) {
  return `$${RATE.format(price)}`;
}
