import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import LegalIndex from "./LegalIndex";

// Text is capped at 600px: lines much longer make readers lose their place.
function LegalBody({ sections, updated, label, id }) {
  return (
    <Section id={id} aria-label={label}>
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-4 md:grid-cols-12 md:gap-y-5">
        <p className="m-0 text-small text-faint md:col-span-12">
          Last updated {updated}
        </p>
        <div className="md:sticky md:top-anchor md:col-span-4 md:self-start lg:col-span-3">
          <LegalIndex sections={sections} />
        </div>
        <ol
          aria-label={label}
          className="m-0 mt-3 list-none p-0 md:col-span-8 md:col-start-5 md:mt-0"
        >
          {sections.map((section) => (
            <li
              key={section.id}
              id={section.id}
              className="flex scroll-mt-anchor flex-col gap-3 border-t border-border-strong pb-7 pt-5 first:border-t-0 last:pb-0 md:pb-9 md:pt-6 md:first:border-t"
            >
              <h2 className="m-0 text-h3 text-primary">{section.heading}</h2>
              <div className="flex max-w-legal flex-col gap-4 text-base text-secondary">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export default LegalBody;
