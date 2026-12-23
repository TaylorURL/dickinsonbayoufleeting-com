// `hint` is the one-line form, for the menu and Home; `summary` and `detail` are
// for the Services page.
export const SERVICES = [
  {
    id: "fleeting",
    group: "water",
    name: "Long-Term Barge Fleeting",
    hint: "A slip held for your barges between loads.",
    summary:
      "Dedicated slip assignments for loaded or empty barges with a known crew on the dock, built around recurring tow schedules.",
    detail:
      "We hold space for our customers. A week between loads or a quarter, the slip stays yours and somebody has eyes on it. Schedules are coordinated with your dispatcher, your tow company and the terminals you serve, so the barge is ready when you are.",
    meta: "Daily · Monthly",
  },
  {
    id: "shifting",
    group: "water",
    name: "Barge Shifting & Handling",
    hint: "Moves between slips, docks and terminals.",
    summary:
      "On-water shifting between slips, loading docks and adjacent terminals using local towboat partners.",
    detail:
      "Moving a barge from a stand-by slip to a loading berth, swapping a loaded box for an empty, breasting up tows. We know the towboat operators across Galveston Bay and the GIWW, which is what keeps the wait between a call and a move short.",
    meta: "On call",
  },
  {
    id: "mooring",
    group: "water",
    name: "Vessel Mooring & Lay Berth",
    hint: "Fendered, lit mooring between jobs.",
    summary:
      "Safe overnight or extended mooring for towboats, push boats and project vessels along our coastal waterfront.",
    detail:
      "A crew coming off a hitch needs somewhere to tie up, and a project boat between jobs needs somewhere to sit for a few weeks. The mooring is well fendered and lit, with shore access and somebody on site overnight.",
    meta: "24/7",
  },
  {
    id: "cleaning",
    group: "dock",
    name: "Barge Cleaning Coordination",
    hint: "We book the contractor and host the job.",
    summary:
      "We book the cleaning contractor and host the job at our slip, so the boxes come back ready for the next product.",
    detail:
      "We do not clean barges. It is a regulated specialty and the contractors who do it are set up for it, so we book the slot, host the cleaning vessel at our slip, and hand the barge back load-ready with the paperwork done.",
    meta: "Vendor coordinated",
  },
  {
    id: "repair",
    group: "dock",
    name: "Repair & Survey Coordination",
    hint: "Slip and laydown room for vendors.",
    summary:
      "Slip space and shore access for marine surveyors, drydock movements and repair vendors working your boats.",
    detail:
      "When a hull survey or a coatings job comes due we provide the slip, the gangway and the laydown room. We keep current numbers for the local surveyors, repair yards and welders, so somebody can usually be on board the same day.",
    meta: "Surveyor friendly",
  },
  {
    id: "logistics",
    group: "dock",
    name: "Marine Logistics Support",
    hint: "Line handling, escort and crew changes.",
    summary:
      "Local hands at the dock: line handling, gangway, escort and small-boat support for visiting crews.",
    detail:
      "A crew change, a hot-shot delivery, landing a tug in a tight slip: all of it goes faster with somebody on the dock who already knows the water. Your dispatcher still runs the job. Our crew is the pair of hands at this end of it.",
    meta: "Shore crew",
  },
  {
    id: "leasing",
    group: "dock",
    name: "Waterfront Dock Leasing",
    hint: "Five gated acres on a long-term lease.",
    summary:
      "Five-acre coastal yards available for long-term lease with dedicated bulkhead frontage and direct GIWW or bay access.",
    detail:
      "Operators who need their own footprint can lease dock and yard space at Dickinson or Freeport long-term. Each yard has bulkhead frontage, gated entry and room to lay down spuds, deck barges and small project equipment. Power drops go in on request. The crew is on site, so nobody has to hire line handlers.",
    meta: "Long-term lease",
  },
];

export const JOB_GROUPS = [
  { id: "water", heading: "On the Water" },
  { id: "dock", heading: "On the Dock" },
].map((group) => ({
  ...group,
  jobs: SERVICES.filter((service) => service.group === group.id),
}));
