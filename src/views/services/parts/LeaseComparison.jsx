import { useState } from "react";
import CoastChart from "../../../components/charts/CoastChart";
import Breadcrumbs from "../../../components/navigation/Breadcrumbs";
import Button from "../../../components/ui/Button";
import { CheckIcon } from "../../../components/ui/CheckIcon";
import { Container } from "../../../components/ui/Container";
import {
  FACILITIES,
  FACILITY_SPEC_ROWS,
} from "../../../constants/facilities/FacilityConstants";
import { rate } from "../../../utils/rates/RateUtility";

const SHARED_TERMS = FACILITIES[0].included.filter((term) =>
  FACILITIES.every((facility) => facility.included.includes(term)),
);

// Below 720px each row's name takes its own line above the two values, so both
// yards stay side by side on a phone. The roles keep it a table to a screen
// reader once its display changes.
const ROW =
  "grid grid-cols-2 gap-x-5 border-b border-border py-3 sm:table-row sm:p-0";
const ROW_HEAD =
  "col-span-2 px-0 text-left text-small font-normal text-faint sm:border-b sm:border-border sm:py-3 sm:pr-5 sm:align-baseline";
const CELL =
  "min-w-0 px-0 text-left align-baseline text-base text-primary transition-colors duration-quick ease-settle sm:border-b sm:border-border sm:px-4 sm:py-3";

function LeaseTable({ activeId, onSelect }) {
  const cell = (facility) => ({
    role: "cell",
    onPointerEnter: (event) => {
      if (event.pointerType === "mouse") onSelect(facility.id);
    },
    className: `${CELL} ${activeId === facility.id ? "sm:bg-bg-deep" : ""}`,
  });

  return (
    <table
      role="table"
      className="block w-full border-separate border-spacing-0 sm:table"
    >
      <caption className="sr-only">
        Lease rates and particulars for the Dickinson and Freeport yards
      </caption>
      <thead className="block sm:table-header-group">
        <tr
          role="row"
          className="grid grid-cols-2 gap-x-5 border-b border-primary pb-2 sm:table-row"
        >
          <td className="hidden border-b border-primary sm:table-cell sm:w-[104px]" />
          {FACILITIES.map((facility) => (
            <th
              key={facility.id}
              role="columnheader"
              scope="col"
              className="px-0 text-left font-condensed text-h3 text-primary sm:border-b sm:border-primary sm:px-4 sm:pb-2"
            >
              {facility.shortName}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        <tr role="row" className={ROW}>
          <th role="rowheader" scope="row" className={ROW_HEAD}>
            Monthly
          </th>
          {FACILITIES.map((facility) => (
            <td key={facility.id} {...cell(facility)}>
              <span className="font-condensed text-figure tabular-nums">
                {rate(facility.price)}
              </span>
            </td>
          ))}
        </tr>
        {FACILITY_SPEC_ROWS.map((row) => (
          <tr key={row.label} role="row" className={ROW}>
            <th role="rowheader" scope="row" className={ROW_HEAD}>
              {row.label}
            </th>
            {FACILITIES.map((facility) => (
              <td key={facility.id} {...cell(facility)}>
                {row.read(facility)}
                {row.note ? (
                  <span className="text-faint">, {row.note}</span>
                ) : null}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LeaseComparison() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section
      data-surface="light"
      aria-label="Lease rates"
      className="relative pb-band pt-chrome"
    >
      <Container className="flex flex-col gap-6 pt-6 md:gap-7 md:pt-7">
        <div className="flex flex-col gap-3">
          <Breadcrumbs />
          <h1 className="m-0 text-h1-mobile text-primary md:text-h1">
            <span className="inline-block">Lease the dock.</span>{" "}
            <span className="inline-block">Use the crew as you need it.</span>
          </h1>
          <p className="m-0 max-w-prose text-lead-mobile text-secondary md:text-lead">
            What a lease at Dickinson or Freeport carries, and the seven jobs
            the shore crew already covers on both yards.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-9">
          <div id="rates" className="flex min-w-0 flex-col gap-6">
            <LeaseTable activeId={activeId} onSelect={setActiveId} />

            <div className="grid grid-cols-[minmax(0,1fr)] gap-x-7 gap-y-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div className="flex flex-col gap-3">
                <h2 className="m-0 text-h5 text-primary">Both leases carry</h2>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {SHARED_TERMS.map((term) => (
                    <li
                      key={term}
                      className="flex items-start gap-3 text-base text-secondary"
                    >
                      <CheckIcon size={18} className="mt-1 flex-none" />
                      {term}
                    </li>
                  ))}
                  <li className="flex items-start gap-3 text-base text-secondary">
                    <CheckIcon size={18} className="mt-1 flex-none" />
                    Room to lay down spuds and deck barges, and power drops on
                    request
                  </li>
                </ul>
              </div>
              <Button
                variant="primary"
                to="/contact"
                className="w-full xs:w-auto"
              >
                Get Lease Terms
              </Button>
            </div>
          </div>

          <CoastChart
            activeId={activeId}
            onSelect={setActiveId}
            hrefFor={() => "#rates"}
            className="coast-chart-small h-chart-band border border-border-strong lg:h-[540px]"
          />
        </div>
      </Container>
    </section>
  );
}

export default LeaseComparison;
