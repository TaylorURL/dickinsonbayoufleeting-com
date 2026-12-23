import {
  ABOUT_TIMELINE,
  YARD_STAGES,
} from "../../../constants/about/AboutConstants";
import { COAST_CHART } from "../../../constants/charts/ChartConstants";
import { FACILITIES } from "../../../constants/facilities/FacilityConstants";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";
import { chartPoint } from "../../../utils/charts/ChartUtility";

const MARK =
  "h-[14px] w-[14px] rounded-[50%] border-2 border-[#ffffff] bg-highlight shadow-[0_0_0_1.5px_var(--color-highlight)]";

// Each name sits on the clear side of its yard: Dickinson's on the land,
// Freeport's over the sea.
const NAME_SIDE = {
  dickinson:
    "right-[calc(100%+12px)] top-[-6px] items-end text-right [&>*]:bg-bg",
  freeport:
    "left-[calc(100%+12px)] top-[-6px] [text-shadow:0_0_3px_var(--color-sea),0_0_3px_var(--color-sea),0_0_5px_var(--color-sea)]",
};

function StageChart() {
  return (
    <div
      role="img"
      aria-label={`Chart of the upper Texas coast. ${FACILITIES.map(
        (yard) => `${yard.shortName}: ${YARD_STAGES[yard.id]}`,
      ).join(". ")}.`}
      className="relative h-[216px] overflow-hidden border border-border-strong bg-[var(--color-sea)] xs:h-[440px] lg:h-auto lg:min-h-[480px]"
    >
      {/* Placed by the Dickinson mark, so both yards stay in the frame. */}
      <div className="absolute left-[calc(56%-324px)] top-[-101px] w-[560px] xs:left-[calc(52%-671px)] xs:top-[-202px] xs:w-[1160px]">
        <img
          src={COAST_CHART.src}
          alt=""
          width={COAST_CHART.width}
          height={COAST_CHART.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full max-w-[none]"
        />
        {FACILITIES.map((yard) => {
          const { x, y } = chartPoint(yard);
          return (
            <div
              key={yard.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={`block ${MARK}`} />
              <p
                className={`absolute m-0 flex w-[136px] flex-col xs:w-[230px] ${NAME_SIDE[yard.id]}`}
              >
                <span className="font-condensed text-h4 text-primary">
                  {yard.shortName}
                </span>
                <span className="text-small text-secondary">
                  {YARD_STAGES[yard.id]}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AboutTimeline() {
  return (
    <Section id="timeline" aria-label="The yards over time">
      <Container className="flex flex-col gap-6 md:gap-7">
        <SectionHead title="The yards over time." />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-12 lg:gap-x-grid-gutter">
          <ol className="m-0 flex list-none flex-col p-0 lg:col-span-6 lg:justify-between">
            {ABOUT_TIMELINE.map((entry) => (
              <li
                key={entry.period}
                className="relative pb-5 pl-7 before:absolute before:bottom-[-5px] before:left-[6px] before:top-[5px] before:w-[2px] before:bg-highlight before:content-[''] last:pb-0 last:before:hidden lg:flex-1 lg:last:flex-none"
              >
                <span className={`absolute left-0 top-[5px] ${MARK}`} />
                {/* On phones the stage shares the title's line. */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 xs:flex-col-reverse xs:items-start">
                  <h3 className="m-0 text-h5 text-primary xs:text-h4">
                    {entry.title}
                  </h3>
                  <p className="m-0 text-small text-faint">{entry.period}</p>
                </div>
                <p className="m-0 max-w-prose pt-1 text-base text-secondary">
                  {entry.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="order-first lg:order-none lg:col-span-6 lg:grid">
            <StageChart />
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default AboutTimeline;
