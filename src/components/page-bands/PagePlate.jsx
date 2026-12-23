import Breadcrumbs from "../navigation/Breadcrumbs";
import ChartGround from "../charts/ChartGround";
import { Container } from "../ui/Container";

function PagePlate({ title, subtitle, children }) {
  return (
    <section
      data-surface="light"
      aria-label={title}
      className="relative isolate flex min-h-plate-page flex-col justify-center overflow-hidden border-b border-border-strong pb-8 pt-plate-top"
    >
      <ChartGround />

      <Container className="flex flex-col items-start gap-4">
        <Breadcrumbs />
        <h1 className="m-0 min-w-0 max-w-[720px] text-h1-mobile md:text-h1">
          {title}
        </h1>
        {subtitle ? (
          <p className="m-0 max-w-plate-lede text-lead-mobile text-secondary md:text-lead">
            {subtitle}
          </p>
        ) : null}
        {children ? (
          <div className="flex w-full flex-col gap-3 pt-2 xs:w-auto xs:flex-row xs:items-center">
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export default PagePlate;
