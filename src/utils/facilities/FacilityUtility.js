export function addressLine({ street, city, state, postalCode }) {
  return `${street}, ${city}, ${state} ${postalCode}`;
}

// Takes the same lat/lng as the structured data so the two can't disagree.
// Both yards are north and west, so N and W are fixed.
export function positionLine(lat, lng) {
  return `${lat.toFixed(3)}° N · ${Math.abs(lng).toFixed(3)}° W`;
}
