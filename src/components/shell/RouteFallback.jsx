import ChartGround from "../charts/ChartGround";
import { Container } from "../ui/Container";

// Stands in for a route while its chunk loads, matching the page header's size
// so nothing moves when it lands. A full viewport tall so the footer stays off screen.
const PLACEHOLDER_BAR = "block box-border bg-layer-2 bg-clip-content";
// Heights in line boxes (lh), not pixels, so each bar matches the line it
// replaces exactly. Each bar carries that line's font and size.
const SLOT = {
  crumbs: "font-body text-micro h-[1lh] py-1",
  title: "font-condensed text-h1-mobile md:text-h1 h-[1lh] py-1 md:py-2",
  lede: "font-body text-lead-mobile md:text-lead h-[1lh] py-[6px]",
  button: "h-control-md",
  number: "h-control-lg",
};

const Bar = ({ slot, className }) => (
  <span className={`${PLACEHOLDER_BAR} ${SLOT[slot]} ${className}`} />
);

// The bars are siblings, not wrapped, because the header spaces its blocks with one gap.
// `titleWrap` hides the second title line from the width where the title fits on one.
function HeaderBars({ titleWrap, longLede, ledeWidth, children }) {
  return (
    <>
      <Bar slot="crumbs" className="w-[108px]" />
      <span className="block w-full">
        <Bar slot="title" className="w-[min(100%,420px)]" />
        {titleWrap ? (
          <Bar slot="title" className={`w-1/2 ${titleWrap}`} />
        ) : null}
      </span>
      <span className={`block w-full ${ledeWidth}`}>
        <Bar slot="lede" className="w-full" />
        {longLede ? (
          <>
            <Bar slot="lede" className="w-full" />
            <Bar slot="lede" className="w-full md:hidden" />
          </>
        ) : null}
        {children}
        <Bar slot="lede" className="w-2/3" />
      </span>
    </>
  );
}

function PlateFallback({ actions = 0, longTitle, longLede }) {
  return (
    <div className="relative isolate flex min-h-plate-page flex-col justify-center overflow-hidden border-b border-border-strong pb-8 pt-plate-top">
      <ChartGround />
      <Container
        aria-hidden="true"
        className="flex animate-arrive flex-col items-start gap-4 motion-reduce:animate-none"
      >
        <HeaderBars
          titleWrap={longTitle ? "min-[480px]:hidden" : undefined}
          longLede={longLede}
          ledeWidth="max-w-plate-lede"
        />
        {actions === 1 ? (
          <Bar slot="number" className="mt-2 w-[186px]" />
        ) : null}
        {actions === 2 ? (
          <span className="flex w-full flex-col gap-3 pt-2 xs:flex-row">
            <Bar slot="button" className="w-full xs:w-[164px]" />
            <Bar slot="button" className="w-full xs:w-[159px]" />
          </span>
        ) : null}
      </Container>
    </div>
  );
}

const TABLE_ROWS = 6;

// Services has no header band: its words sit on plain paper over the lease
// table, with the chart beside it from 1080px.
function TableFallback() {
  return (
    <div className="pt-chrome">
      <Container
        aria-hidden="true"
        className="flex animate-arrive flex-col gap-6 pt-6 motion-reduce:animate-none md:gap-7 md:pt-7"
      >
        <div className="flex flex-col gap-3">
          <HeaderBars titleWrap="sm:hidden" ledeWidth="max-w-prose">
            <Bar slot="lede" className="w-full min-[480px]:hidden" />
          </HeaderBars>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-9">
          <div className="border-t border-primary">
            {Array.from({ length: TABLE_ROWS }, (_, row) => (
              <span
                key={row}
                className="flex h-[102px] items-center border-b border-border sm:h-[72px] md:h-[59px] lg:h-[72px]"
              >
                <Bar slot="lede" className="w-2/3" />
              </span>
            ))}
          </div>
          <span className="hidden h-[540px] border border-border-strong bg-layer-2 lg:block" />
        </div>
      </Container>
    </div>
  );
}

function RouteFallback({ table = false, ...header }) {
  return (
    <div
      data-surface="light"
      role="status"
      aria-busy="true"
      aria-label="Loading the page"
      className="flex flex-col [min-height:100svh]"
    >
      {table ? <TableFallback /> : <PlateFallback {...header} />}
    </div>
  );
}

export default RouteFallback;
