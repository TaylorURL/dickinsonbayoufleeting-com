import { ABOUT_VALUES } from "../../../constants/about/AboutConstants";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";

function AboutValues() {
  return (
    <Section id="values" aria-label="How we work" className="bg-bg-deep">
      <Container className="flex flex-col gap-5 md:gap-6">
        <SectionHead title="Four things we hold to." />
        <dl className="m-0 border-t border-primary">
          {ABOUT_VALUES.map((value) => (
            <div
              key={value.title}
              className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-1 border-b border-border-strong py-3 md:grid-cols-12 md:items-baseline md:py-5"
            >
              <dt className="font-condensed text-h4 text-primary md:col-span-4 md:text-h3">
                {value.title}
              </dt>
              <dd className="m-0 max-w-prose text-base text-secondary md:col-span-8 md:text-lead">
                {value.body}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

export default AboutValues;
