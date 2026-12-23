import { COAST_CHART } from "../../constants/charts/ChartConstants";

const percent = (part, whole) => Math.round((part / whole) * 1e4) / 100;

// Where a position falls on the coast drawing, in percent from its top left.
export function chartPoint({ lat, lng }) {
  const { west, east, north, south } = COAST_CHART;
  return {
    x: percent(lng - west, east - west),
    y: percent(north - lat, north - south),
  };
}
