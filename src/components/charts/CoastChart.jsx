import { useRef } from "react";
import {
  CHART_LABELS,
  COAST_CHART,
} from "../../constants/charts/ChartConstants";
import { FACILITIES } from "../../constants/facilities/FacilityConstants";
import { chartPoint } from "../../utils/charts/ChartUtility";

const place = (position) => {
  const { x, y } = chartPoint(position);
  return { left: `${x}%`, top: `${y}%` };
};

// The browser scrolls to a mark that takes focus outside the closer view, and
// the drawing then moves to it, so that scroll is undone. overflow: clip would
// send the same scroll to the page instead.
const holdStill = ({ currentTarget }) => {
  currentTarget.scrollTop = 0;
  currentTarget.scrollLeft = 0;
};

// Styles are in tailwind.css under "Coast chart". Every mark is a link to
// `hrefFor(yard)`, so the chart still leads somewhere without script.
function CoastChart({ activeId, onSelect, hrefFor, priority, className = "" }) {
  const active = FACILITIES.find((facility) => facility.id === activeId);
  const focus = active ? chartPoint(active) : null;
  const chart = useRef(null);

  // The button leaves with the closer view, so focus goes back to the chart.
  const showWhole = () => {
    onSelect(null);
    chart.current.focus({ preventScroll: true });
  };

  return (
    <div
      ref={chart}
      role="group"
      tabIndex={-1}
      aria-label="Chart of the upper Texas coast"
      onFocus={holdStill}
      onScroll={holdStill}
      onKeyDown={(event) => {
        if (event.key === "Escape" && active) showWhole();
      }}
      className={`coast-chart outline-none ${className}`.trim()}
    >
      <div
        className="coast-map"
        data-active={active?.id}
        style={focus ? { "--chart-x": focus.x, "--chart-y": focus.y } : null}
      >
        <img
          src={COAST_CHART.src}
          width={COAST_CHART.width}
          height={COAST_CHART.height}
          fetchPriority={priority ? "high" : undefined}
          alt="The Texas coast from the Houston Ship Channel and Galveston Bay down the Gulf Intracoastal Waterway to Freeport."
          className="block h-full w-full"
        />
        {CHART_LABELS.map((label) => (
          <span
            key={label.text}
            aria-hidden="true"
            data-kind={label.kind}
            data-anchor={label.anchor}
            data-wide={label.wide}
            className="coast-label"
            style={place(label)}
          >
            {label.text}
          </span>
        ))}
        {FACILITIES.map((facility) => (
          <a
            key={facility.id}
            href={hrefFor(facility)}
            aria-label={`${facility.shortName} yard, ${facility.waterway}`}
            data-yard={facility.id}
            data-active={facility.id === activeId}
            className="coast-mark"
            style={place(facility)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") onSelect(facility.id);
            }}
            onFocus={() => onSelect(facility.id)}
            onClick={(event) => {
              event.preventDefault();
              onSelect(facility.id);
            }}
          >
            <span className="coast-name">{facility.shortName}</span>
          </a>
        ))}
      </div>

      {active ? (
        <button
          type="button"
          onClick={showWhole}
          className="coast-reset absolute z-raised inline-flex min-h-control-md items-center rounded-sm border border-border-strong bg-surface px-4 font-body text-small-strong text-primary transition-colors duration-quick ease-settle hover:bg-bg-deep"
        >
          Show the Whole Coast
        </button>
      ) : null}
    </div>
  );
}

export default CoastChart;
