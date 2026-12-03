import {
  PHONE_NUMBER,
  telHref,
} from "../../constants/contact/PhoneNumberConstants";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import { MICRO } from "../../constants/ui/LayoutConstants";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";

function CTAStrip({
  title = "Take a yard on a lease.",
  body = "Tell us the footprint you need and the reach your tow runs. We send written lease terms inside one business day, and the line is faster still.",
  primary = { label: "Get Lease Terms", to: "/contact" },
}) {
  const phoneHref = telHref();
  return (
    <Section surface="dark" aria-label="Get in touch">
      <Container>
        <Reveal className="grid grid-cols-[minmax(0,1fr)] gap-y-8 md:grid-cols-12 md:items-end md:gap-x-grid-gutter">
          <div className="flex min-w-0 flex-col gap-5 md:col-span-7">
            <h2 className="m-0 text-h2-mobile text-primary md:text-h2">
              {title}
            </h2>
            <p className="m-0 text-lead-mobile text-secondary md:text-lead">
              {body}
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-5 border-t border-border-strong pt-6 md:col-span-5 md:items-end md:text-right">
            <p className={`${MICRO} m-0 text-faint`}>Direct Line</p>
            <a
              href={phoneHref}
              className="inline-flex items-center rounded-sm font-mono text-figure tabular-nums text-primary no-underline transition-colors duration-quick ease-settle hover:text-highlight focus-visible:shadow-focus focus-visible:outline-none"
            >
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
        </Reveal>
      </Container>
    </Section>
  );
}

export default CTAStrip;
