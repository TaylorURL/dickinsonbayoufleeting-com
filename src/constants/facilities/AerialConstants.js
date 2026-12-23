// Public-domain USGS aerials of the water at each yard. The yard positions are
// approximate, so a caption names the area and never a property.
export const AERIAL_CREDIT = "Aerial: USGS";

export const YARD_AERIALS = {
  dickinson: {
    slip: "/images/dickinson-slip-900.webp",
    slipPlace: "Dickinson Bayou",
    waterfront: "/images/dickinson-waterfront",
    place: "Dickinson waterfront, Galveston Bay",
    alt: "Aerial of the waterfront at Dickinson: two barges tied up in a long slip, workboats along the bank and a barge at anchor off the point.",
  },
  freeport: {
    slip: "/images/freeport-slip-900.webp",
    slipPlace: "Freeport waterfront",
    waterfront: "/images/freeport-waterfront",
    place: "The Gulf Intracoastal Waterway at Freeport",
    alt: "Aerial of the Gulf Intracoastal Waterway at Freeport: boats in a slip, a long vessel at the dock beside it and marsh on the far bank.",
  },
};

export const JOB_AERIALS = {
  water: {
    src: "/images/on-the-water",
    width: 1000,
    height: 430,
    alt: "Aerial of a channel with barges tied end to end along the bank and two towboats beside them.",
    place: "Dickinson Bayou",
  },
  dock: {
    src: "/images/on-the-dock",
    width: 1000,
    height: 430,
    alt: "Aerial of a working dock: boats hauled out on the yard, three tied up abreast and a barge along the bulkhead.",
    place: "Docks at Dickinson",
  },
};

// Upright beside a list on Services, and `short` where it sits above the list.
export const DOCK_AERIAL = {
  src: "/images/dock-tall",
  width: 1000,
  height: 1200,
  short: {
    src: "/images/dock-short",
    width: 1200,
    height: 516,
    widths: [720, 1000, 1200],
  },
  alt: "Aerial of a working waterfront: barges and boats tied along the bulkhead, with open water beside them.",
  place: "Docks at Dickinson",
};

export const CHANNEL_AERIAL = {
  src: "/images/freeport-tall",
  width: 1000,
  height: 1200,
  short: { src: "/images/freeport-short", width: 1000, height: 430 },
  alt: "Aerial of a slip off the Gulf Intracoastal Waterway: a towboat and barge inside it and a long vessel at the dock.",
  place: "The Gulf Intracoastal Waterway at Freeport",
};
