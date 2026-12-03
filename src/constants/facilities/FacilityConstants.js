import { PHONE_NUMBER } from "../contact/PhoneNumberConstants";

// Both yards. The pages and the build's structured data all read from here, so
// each rate, address and position is written once.
// Stored as parts because search engines read the parts; the page shows one line.
function addressLine({ street, city, state, postalCode }) {
  return `${street}, ${city}, ${state} ${postalCode}`;
}

// Built from the same lat/lng as the structured data so the two can't disagree.
// Both yards are north and west, so N and W are fixed.
function positionLine(lat, lng) {
  return `${lat.toFixed(3)}° N · ${Math.abs(lng).toFixed(3)}° W`;
}

const YARDS = [
  {
    id: "dickinson",
    code: "F-01",
    name: "Dickinson Facility",
    shortName: "Dickinson",
    street: "2629 Avenue R",
    city: "Dickinson",
    state: "TX",
    postalCode: "77539",
    region: "Galveston Bay · Houston Ship Channel · Coastal Texas",
    waterway: "Galveston Bay",
    reach: "Houston Ship Channel, then the bay",
    lat: 29.471936,
    lng: -94.962547,
    acreage: "5 Acres",
    acres: 5,
    price: 4100,
    included: [
      "Five gated acres of bulkhead frontage",
      "A barge slip held for the lease",
      "Shore crew on site, and a watched gate overnight",
      "Out to the Houston Ship Channel, then the bay",
    ],
  },
  {
    id: "freeport",
    code: "F-02",
    name: "Freeport Facility",
    shortName: "Freeport",
    street: "906 Marlin Ln",
    city: "Freeport",
    state: "TX",
    postalCode: "77541",
    region: "Gulf Intracoastal Waterway · Coastal Brazoria County",
    waterway: "Gulf Intracoastal Waterway",
    reach: "The GIWW, and the Freeport ship channel",
    lat: 28.967116,
    lng: -95.289374,
    acreage: "5 Acres",
    acres: 5,
    price: 4800,
    included: [
      "Five gated acres of bulkhead frontage",
      "A barge slip held for the lease",
      "Shore crew on site, and a watched gate overnight",
      "Straight onto the GIWW and the Freeport ship channel",
    ],
  },
];

export const FACILITIES = YARDS.map((yard) => ({
  ...yard,
  phone: PHONE_NUMBER,
  address: addressLine(yard),
  coord: positionLine(yard.lat, yard.lng),
}));

// The chart's spec sheet and the rate table both use these rows, so they always
// match. The rate is left out because each shows it differently.
export const FACILITY_SPEC_ROWS = [
  { label: "Waterway", read: (f) => f.waterway },
  { label: "Reaches", read: (f) => f.reach },
  { label: "Address", read: (f) => f.address },
  { label: "Position", read: (f) => f.coord, note: "approximate" },
  { label: "Yard", read: (f) => f.acreage, note: "waterfront" },
];
