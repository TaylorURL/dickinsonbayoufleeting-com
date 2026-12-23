import { COAST_CHART } from "../../constants/charts/ChartConstants";

// The still chart behind a page header, placed from the same edge as the words
// so the shore keeps clear of them. Phones have no room for it. The band it
// sits in needs `relative isolate overflow-hidden`.
function ChartGround() {
  return (
    <img
      src={COAST_CHART.src}
      alt=""
      width={COAST_CHART.width}
      height={COAST_CHART.height}
      className="absolute left-[calc(var(--page-edge)-238px)] top-[calc(var(--plate-chart)*-0.24)] z-behind hidden h-auto w-[var(--plate-chart)] max-w-[none] [--plate-chart:max(1748px,100vw)] md:block"
    />
  );
}

export default ChartGround;
