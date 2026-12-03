import { FACILITIES } from "../facilities/FacilityConstants";

// An entry with `groups` opens a panel. Don't make a group of one item. Hints
// are one line, sized for the panel.
export const NAV_LINKS = [
  {
    label: "Services",
    to: "/services",
    groups: [
      {
        heading: "On the water",
        items: [
          {
            label: "Long-Term Barge Fleeting",
            to: "/services#fleeting",
            hint: "A slip held for your barges between loads.",
          },
          {
            label: "Barge Shifting & Handling",
            to: "/services#shifting",
            hint: "Moves between slips, docks and terminals.",
          },
          {
            label: "Vessel Mooring & Lay Berth",
            to: "/services#mooring",
            hint: "Fendered, lit mooring for boats between jobs.",
          },
        ],
      },
      {
        heading: "Alongside the dock",
        items: [
          {
            label: "Barge Cleaning Coordination",
            to: "/services#cleaning",
            hint: "We book the contractor and host the job.",
          },
          {
            label: "Repair & Survey Coordination",
            to: "/services#repair",
            hint: "Slip, gangway and laydown room for vendors.",
          },
        ],
      },
      {
        heading: "Shore side",
        items: [
          {
            label: "Marine Logistics Support",
            to: "/services#logistics",
            hint: "Line handling, escort and crew changes.",
          },
          {
            label: "Waterfront Dock Leasing",
            to: "/services#leasing",
            hint: "Five gated acres on a long-term lease.",
          },
        ],
      },
    ],
    footLabel: "All Services",
    footTo: "/services",
  },
  {
    label: "Facilities",
    to: "/contact#location",
    groups: [
      {
        heading: "The yards",
        items: FACILITIES.map((facility) => ({
          label: facility.shortName,
          to: `/contact#${facility.id}`,
          hint: facility.waterway,
        })),
      },
      {
        heading: "Planning a lease",
        items: [
          {
            label: "Lease Rates",
            to: "/services#rates",
            hint: "What each yard costs and what the term carries.",
          },
          {
            label: "Coverage Area",
            to: "/about#service-area",
            hint: "The bay, the Ship Channel and the GIWW.",
          },
        ],
      },
    ],
    footLabel: "Visit the Yards",
    footTo: "/contact#location",
  },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
