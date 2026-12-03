// The company's time zone, so the footer year doesn't turn over early for visitors elsewhere.
const ZONE = "America/Chicago";

export function currentYear() {
  return Number(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: ZONE,
      year: "numeric",
    }).format(new Date()),
  );
}
