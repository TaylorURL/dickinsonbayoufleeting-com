import { Container } from "../../../components/ui/Container";
import { MapPinIcon } from "../../../components/ui/MapPinIcon";
import { SectionHead } from "../../../components/ui/SectionHead";
import {
  AERIAL_CREDIT,
  YARD_AERIALS,
} from "../../../constants/facilities/AerialConstants";
import { buildMapsHref } from "../../../constants/contact/PhoneNumberConstants";
import { FACILITIES } from "../../../constants/facilities/FacilityConstants";

const NOTES = {
  dickinson:
    "The north yard. A tow leaves it for the Houston Ship Channel, then the bay.",
  freeport:
    "The same operation carried south. A tow leaves it straight onto the Intracoastal.",
};

function YardStrip({ facility }) {
  const aerial = YARD_AERIALS[facility.id];
  return (
    <article aria-label={`${facility.shortName} waterfront`}>
      <figure className="m-0">
        <picture>
          <source
            media="(max-width: 719px)"
            srcSet={`${aerial.waterfront}-phone-800.webp`}
            width={800}
            height={600}
          />
          <img
            src={`${aerial.waterfront}-1600.webp`}
            srcSet={`${aerial.waterfront}-1600.webp 1600w, ${aerial.waterfront}-2400.webp 2400w`}
            sizes="100vw"
            alt={aerial.alt}
            width={2400}
            height={889}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </picture>
        <Container
          as="figcaption"
          className="flex flex-wrap justify-between gap-x-5 pt-2 text-caption text-faint"
        >
          <span>{aerial.place}</span>
          <span>{AERIAL_CREDIT}</span>
        </Container>
      </figure>

      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-2 pt-4 md:grid-cols-12 md:items-baseline">
        <h3 className="m-0 text-h3 text-primary md:col-span-3">
          {facility.shortName}
        </h3>
        <p className="m-0 max-w-prose text-base text-secondary md:col-span-5">
          {NOTES[facility.id]}
        </p>
        <a
          href={buildMapsHref(facility.address)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-control-md items-center gap-2 rounded-sm text-base text-primary underline decoration-border-strong underline-offset-4 hover:decoration-current md:col-span-4 md:justify-self-end"
        >
          <MapPinIcon size={18} className="flex-none" />
          {facility.address}
        </a>
      </Container>
    </article>
  );
}

function YardStrips() {
  return (
    <section
      id="yards"
      data-surface="light"
      aria-label="The two yards"
      className="flex flex-col gap-8 py-band md:gap-9"
    >
      <Container>
        <SectionHead
          title="Two yards, five acres each."
          subtitle="Both are gated bulkhead frontage with room to lay down spuds and deck barges. Which one you want is the reach your tow already runs."
        />
      </Container>
      {FACILITIES.map((facility) => (
        <YardStrip key={facility.id} facility={facility} />
      ))}
    </section>
  );
}

export default YardStrips;
