import Breadcrumbs from "../navigation/Breadcrumbs";
import Film, { PLATE_FILM } from "../ui/Film";
import { rise } from "../ui/Reveal";
import { Container } from "../ui/Container";
import { Eyebrow } from "../ui/Eyebrow";

// Content is centered, not top-aligned, so pages with no buttons don't leave
// empty film under the text.
function PagePlate({ eyebrow, title, subtitle, children }) {
  return (
    <section
      data-plate
      data-surface="dark"
      aria-label={typeof title === "string" ? title : undefined}
      className="relative isolate flex min-h-plate-page flex-col justify-center overflow-hidden pb-7 pt-plate-top text-primary md:pb-9"
    >
      <div aria-hidden="true" className="absolute inset-0 z-behind bg-bg-deep">
        <Film film={PLATE_FILM} />
        <span className="absolute inset-0 bg-plate-scrim" />
      </div>

      {/* data-slot matches each block to its RouteFallback placeholder. */}
      <Container className="relative flex flex-col items-start gap-4 md:gap-5">
        <Breadcrumbs data-slot="crumbs" />
        {eyebrow ? (
          <Eyebrow data-slot="eyebrow" className={rise()}>
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h1
          data-slot="title"
          className={`m-0 min-w-0 max-w-plate-title text-h1-mobile md:text-h1 ${rise(1)}`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            data-slot="lede"
            className={`m-0 max-w-plate-lede text-lead-mobile text-secondary md:text-lead ${rise(2)}`}
          >
            {subtitle}
          </p>
        ) : null}
        {children ? (
          <div
            data-slot="actions"
            className={`flex w-full flex-col gap-3 pt-2 xs:w-auto xs:flex-row xs:items-center ${rise(3)}`}
          >
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export default PagePlate;
