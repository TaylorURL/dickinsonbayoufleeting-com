import {
  ABOUT_STORY,
  STORY_AERIAL,
} from "../../../constants/about/AboutConstants";
import { AerialFigure } from "../../../components/ui/AerialFigure";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";

function AboutStory() {
  return (
    <Section id="story" aria-label="How we got here">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-7 lg:grid-cols-12 lg:gap-x-grid-gutter">
        <AerialFigure
          aerial={STORY_AERIAL}
          sizes="(max-width: 1079.98px) 92vw, 520px"
          className="lg:order-last lg:col-span-5 lg:col-start-8"
        />
        <div className="flex flex-col gap-6 lg:col-span-6 lg:justify-between lg:gap-8">
          {ABOUT_STORY.map((block) => (
            <div key={block.heading} className="flex flex-col gap-2 lg:gap-3">
              <h2 className="m-0 text-h3 text-primary">{block.heading}</h2>
              <p className="m-0 max-w-prose text-base text-secondary lg:text-lead">
                {block.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default AboutStory;
