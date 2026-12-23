// The coast drawing: Census shoreline and Army Corps channel lines on a flat
// grid, so a position is a straight fraction of the drawing's edges.
export const COAST_CHART = {
  src: "/images/upper-texas-coast.svg",
  width: 1748,
  height: 1210,
  west: -96.34863,
  east: -93.95137,
  north: 29.998803,
  south: 28.550958,
};

// `anchor` is the side of the text that sits on the position. `wide` labels
// show only where the drawing is large enough to hold them.
export const CHART_LABELS = [
  {
    text: "Galveston Bay",
    lat: 29.489,
    lng: -94.766,
    kind: "water",
    anchor: "center",
  },
  {
    text: "Houston Ship Channel",
    lat: 29.6219,
    lng: -94.9237,
    kind: "water",
    anchor: "left",
    wide: true,
  },
  {
    text: "Gulf Intracoastal Waterway",
    lat: 29.285,
    lng: -95.075,
    kind: "water",
    anchor: "right",
  },
  { text: "The Gulf", lat: 29.02, lng: -94.86, kind: "sea", anchor: "center" },
  {
    text: "Galveston Island",
    lat: 29.2342,
    lng: -94.8442,
    kind: "island",
    anchor: "center",
    wide: true,
  },
  {
    text: "Texas City",
    lat: 29.395,
    lng: -94.935,
    kind: "town",
    anchor: "right",
    wide: true,
  },
];
