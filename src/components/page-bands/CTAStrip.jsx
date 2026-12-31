import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Film from "../ui/Film";
import { PhoneIcon } from "../ui/PhoneIcon";

// The words sit under the film, not on it: the barge crosses the whole frame.
// picture={false} leaves the film out, for pages that are only read.
function CTAStrip({
  title,
  body,
  primary = { label: "Get Lease Terms", to: "/contact" },
  picture = true,
}) {
  const padTop = picture ? "pt-6 md:pt-8" : "pt-9 md:pt-10";

  return (
    <section data-surface="dark" aria-label="Get in touch" className="relative">
      {picture ? (
        <Film className="relative aspect-video md:aspect-auto md:h-tow" />
      ) : null}
      <Container
        className={`grid grid-cols-[minmax(0,1fr)] gap-x-9 gap-y-5 pb-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end ${padTop}`}
      >
        <div className="flex max-w-prose flex-col gap-3">
          <h2 className="m-0 text-h2-mobile text-primary md:text-h2">
            {title}
          </h2>
          <p className="m-0 text-lead-mobile text-secondary md:text-lead">
            {body}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-7">
          <a
            href={telHref()}
            className="inline-flex min-h-control-md items-center gap-3 whitespace-nowrap rounded-sm font-condensed text-figure tabular-nums text-primary no-underline"
          >
            <PhoneIcon size={24} className="flex-none" />
            {PHONE_NUMBER}
          </a>
          <Button
            variant="primary"
            to={primary.to}
            className="w-full xs:w-auto"
          >
            {primary.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default CTAStrip;
