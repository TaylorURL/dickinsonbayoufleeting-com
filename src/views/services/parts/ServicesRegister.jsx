import { SERVICES } from "../../../constants/services/ServiceConstants";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";
import { Reveal, Stagger, staggerChild } from "../../../components/ui/Reveal";
import ServiceRow from "../../../components/services/ServiceRow";

// Rows keep each service's id: the search and the nav link straight to them.
function ServicesRegister({ surface = "dark" }) {
  return (
    <Section surface={surface} id="services-detail" aria-label="Services">
      <Container className="flex flex-col gap-7 md:gap-9">
        <Reveal>
          <SectionHead
            title="Seven jobs the crew already covers."
            subtitle="A lease here comes with the people who work the dock. Anything not on the list, call and ask."
          />
        </Reveal>

        <Stagger
          as="ol"
          aria-label="Service List"
          className="m-0 list-none p-0"
        >
          {SERVICES.map((service, i) => (
            <ServiceRow
              key={service.id}
              service={service}
              detailed
              className={staggerChild(i)}
            />
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

export default ServicesRegister;
