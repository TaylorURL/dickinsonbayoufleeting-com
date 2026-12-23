import Button from "../../../components/ui/Button";
import {
  AERIAL_CREDIT,
  YARD_AERIALS,
} from "../../../constants/facilities/AerialConstants";
import { openInquiry } from "../../../services/inquiries/InquiryOpenService";
import { rate } from "../../../utils/rates/RateUtility";

export function panelId(facility) {
  return `yard-${facility.id}`;
}

// The two slices share one height between them, so opening one aerial closes
// the other and the stack never changes size. On phones only the chosen yard
// shows its aerial. Only the chart opens one: a panel that grew as it was pressed
// would move its own button out from under the press.
const SLICE = {
  idle: "hidden xl:block xl:h-slice",
  open: "block h-slice-open",
  shut: "hidden xl:block xl:h-0",
};

function YardPanel({ facility, state, onSelect }) {
  return (
    <article
      id={panelId(facility)}
      aria-label={`${facility.shortName} yard`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onSelect(facility.id);
      }}
      onFocus={() => onSelect(facility.id)}
      className="min-w-0 border-b border-border-strong xl:overflow-hidden xl:rounded-sm xl:border xl:border-border-strong xl:bg-surface"
    >
      <div
        className={`relative -mx-gutter overflow-hidden sm:mx-0 ${SLICE[state]}`}
      >
        <img
          src={YARD_AERIALS[facility.id].slip}
          alt=""
          width={900}
          height={409}
          loading="lazy"
          decoding="async"
          className="block h-slice-open w-full object-cover"
        />
        <p className="absolute bottom-0 right-0 m-0 flex gap-3 bg-surface px-2 text-caption text-secondary">
          <span>{YARD_AERIALS[facility.id].slipPlace}</span>
          <span>{AERIAL_CREDIT}</span>
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-3 py-4 xl:p-5">
        <div className="flex min-w-0 flex-col gap-1 self-start">
          <h2 className="m-0 text-h3 text-primary">{facility.shortName}</h2>
          <p className="m-0 text-base leading-snug text-primary">
            {facility.waterway}
          </p>
        </div>
        <p className="m-0 flex flex-col items-end self-start">
          <span className="font-condensed text-h3 tabular-nums text-primary">
            {rate(facility.price)}
          </span>
          <span className="text-small text-secondary">a month</span>
        </p>
        <p className="m-0 text-small text-secondary xl:col-span-2">
          Reaches: {facility.reach}
        </p>
        <Button
          size="sm"
          href="/contact"
          onClick={(event) => openInquiry(event, facility.shortName)}
          className="xl:col-span-2"
        >
          Ask About {facility.shortName}
        </Button>
      </div>
    </article>
  );
}

export default YardPanel;
