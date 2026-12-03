import { BAND } from "../../constants/ui/LayoutConstants";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { Stagger, staggerChild } from "../ui/Reveal";

// Text is capped at 640px: lines much longer make readers lose their place.
function LegalBody({ sections, updated, label, id, surface = "light" }) {
  return (
    <Section surface={surface} id={id} aria-label={label}>
      <Container className={BAND}>
        <Stagger
          as="ol"
          aria-label="Sections"
          className="m-0 list-none border-t border-border p-0"
        >
          {sections.map((section, idx) => (
            <li
              key={section.id}
              id={section.id}
              className={`grid scroll-mt-anchor grid-cols-[minmax(0,1fr)] items-baseline gap-x-6 gap-y-3 border-b border-border py-7 sm:grid-cols-[theme(spacing.index)_minmax(0,1fr)] ${staggerChild(idx)}`}
            >
              <span
                aria-hidden="true"
                className="self-start font-mono text-code text-muted"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h2 className="m-0 text-h4 text-primary">{section.heading}</h2>
              <div className="col-start-1 flex max-w-legal flex-col gap-4 font-body text-base text-secondary sm:col-start-2">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </Stagger>
        <p className="m-0 font-body text-small text-faint">
          Last updated · {updated}
        </p>
      </Container>
    </Section>
  );
}

export default LegalBody;
