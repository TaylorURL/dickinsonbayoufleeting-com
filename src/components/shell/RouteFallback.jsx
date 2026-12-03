import { Container } from "../ui/Container";

// Stands in for a route while its chunk loads, matching the page header's size
// so nothing moves when it lands. A full viewport tall so the footer stays off screen.
const PLACEHOLDER_BAR =
  "block box-border border-l-2 border-border bg-layer-2 bg-clip-content";
// Heights in line boxes (lh), not pixels, so each bar matches the line it
// replaces exactly. Each bar carries that line's font and size.
const SLOT = {
  crumbs: "font-body text-micro h-[1lh]",
  eyebrow: "font-mono text-eyebrow h-[1lh]",
  // The title and lede each wrap to two lines.
  title: "font-condensed text-h1 h-[2lh]",
  lede: "font-body text-lead h-[2lh]",
  actions: "h-control-lg",
};

// The bars are siblings, not wrapped, because the header spaces its blocks with one gap.
function RouteFallback({ actions = false }) {
  return (
    <div
      data-surface="dark"
      role="status"
      aria-busy="true"
      aria-label="Loading the page"
      className="flex flex-col [min-height:100svh]"
    >
      <div
        data-plate
        className="relative flex min-h-plate-page flex-col justify-center bg-bg-deep pb-7 pt-plate-top md:pb-9"
      >
        <Container
          aria-hidden="true"
          className="flex animate-arrive flex-col items-start gap-4 motion-reduce:animate-none md:gap-5"
        >
          <span
            data-loading
            data-slot="crumbs"
            className={`${PLACEHOLDER_BAR} ${SLOT.crumbs} w-[108px]`}
          />
          <span
            data-loading
            data-slot="eyebrow"
            className={`${PLACEHOLDER_BAR} ${SLOT.eyebrow} w-[84px]`}
          />
          <span
            data-loading
            data-slot="title"
            className={`${PLACEHOLDER_BAR} ${SLOT.title} w-full max-w-display`}
          />
          <span
            data-loading
            data-slot="lede"
            className={`${PLACEHOLDER_BAR} bg-layer-1 ${SLOT.lede} w-full max-w-prose`}
          />
          {actions ? (
            <span
              data-loading
              data-slot="actions"
              className={`${PLACEHOLDER_BAR} ${SLOT.actions} mt-2 w-[186px]`}
            />
          ) : null}
        </Container>
      </div>
    </div>
  );
}

export default RouteFallback;
