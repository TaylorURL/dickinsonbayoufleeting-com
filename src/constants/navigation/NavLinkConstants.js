import { FACILITIES } from "../facilities/FacilityConstants";
import { JOB_GROUPS } from "../services/ServiceConstants";

// An entry with `groups` opens a panel. Don't make a group of one item. Hints
// are one line, sized for the panel.
export const NAV_LINKS = [
  {
    label: "Services",
    to: "/services",
    groups: JOB_GROUPS.map((group) => ({
      heading: group.heading,
      items: group.jobs.map((job) => ({
        label: job.name,
        to: `/services#${job.id}`,
        hint: job.hint,
      })),
    })),
    footLabel: "All Services",
    footTo: "/services",
  },
  {
    label: "Facilities",
    to: "/contact#location",
    groups: [
      {
        heading: "The Yards",
        items: FACILITIES.map((facility) => ({
          label: facility.shortName,
          to: `/contact#${facility.id}`,
          hint: facility.waterway,
        })),
      },
      {
        heading: "Planning a Lease",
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
