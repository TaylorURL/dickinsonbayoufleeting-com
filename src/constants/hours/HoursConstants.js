// `value` is what people see; `days`, `opens` and `closes` are the same hours
// for the structured data. Change both together.
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const EVERY_DAY = [...WEEKDAYS, "Saturday", "Sunday"];

export const HOURS = [
  {
    id: "office",
    label: "Office",
    value: "Mon-Fri · 7a-5p CT",
    days: WEEKDAYS,
    opens: "07:00",
    closes: "17:00",
  },
  {
    id: "shore-crew",
    label: "Shore Crew",
    value: "24 / 7 · On-call answered",
    days: EVERY_DAY,
    opens: "00:00",
    closes: "23:59",
  },
];

// The strip has one line, so it gets a shorter version.
export const HOURS_SHORT = "Mon-Fri 7a-5p CT · Shore crew 24/7";
