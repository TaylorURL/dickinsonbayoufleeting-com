import { AerialFigure } from "../../../components/ui/AerialFigure";
import { Container } from "../../../components/ui/Container";
import { Disclosure } from "../../../components/ui/Disclosure";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";
import { CHANNEL_AERIAL } from "../../../constants/facilities/AerialConstants";
import { FAQ_ITEMS } from "../../../constants/faqs/FAQConstants";

function FAQ() {
  return (
    <Section id="faq" aria-label="Common questions">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-y-7">
        <SectionHead title="Straight answers." />
        <AerialFigure
          aerial={CHANNEL_AERIAL}
          sizes="(max-width: 1079px) 100vw, 480px"
          className="lg:sticky lg:top-anchor lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
        />
        <div className="border-t border-primary lg:col-start-1">
          {FAQ_ITEMS.map((item) => (
            <Disclosure
              key={item.q}
              open={item === FAQ_ITEMS[0]}
              summary={
                <span className="min-w-0 text-lead font-semibold text-primary">
                  {item.q}
                </span>
              }
            >
              <p className="m-0 max-w-prose pb-5 text-base text-secondary">
                {item.a}
              </p>
            </Disclosure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default FAQ;
