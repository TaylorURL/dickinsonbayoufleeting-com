import { SERVICE_AREA_CITIES } from "../../../constants/areas/ServiceAreaConstants";
import { PHONE_NUMBER } from "../../../constants/contact/PhoneNumberConstants";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";

const COUNTIES = [...new Set(SERVICE_AREA_CITIES.map((city) => city.county))];

// The last county has the fewest towns, so its column has room for the note.
const LAST_COUNTY = COUNTIES[COUNTIES.length - 1];

const townsIn = (county) =>
  SERVICE_AREA_CITIES.filter((city) => city.county === county).map((city) =>
    city.name.replace(", TX", ""),
  );

function CountyTowns({ county, children }) {
  const towns = townsIn(county);
  const wide = towns.length > 4;
  return (
    <div className={`flex flex-col ${wide ? "lg:col-span-2" : ""}`}>
      <h3 className="m-0 pb-2 text-h4 text-primary">{county}, TX</h3>
      <ul
        className={`m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-x-4 border-t border-primary p-0 pt-1 lg:pt-0 ${
          wide ? "lg:grid-cols-2 lg:gap-x-grid-gutter" : "lg:grid-cols-1"
        }`}
      >
        {towns.map((town) => (
          <li
            key={town}
            className="py-1 text-base text-primary lg:border-b lg:border-border lg:py-3 lg:text-lead"
          >
            {town}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

function ServiceArea() {
  return (
    <Section
      id="service-area"
      aria-label="Where we work"
      className="bg-bg-deep"
    >
      <Container className="flex flex-col gap-6 md:gap-7">
        <SectionHead
          title="Galveston Bay, the Ship Channel, the GIWW."
          subtitle="Dickinson has quick access to the Houston Ship Channel. Freeport carries the operation south along the Gulf Intracoastal Waterway."
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-5 lg:grid-cols-4">
          {COUNTIES.map((county) => (
            <CountyTowns key={county} county={county}>
              {county === LAST_COUNTY ? (
                <p className="m-0 max-w-prose text-base text-secondary pt-5 lg:mt-auto lg:pt-6">
                  A town not on this list is not a no. Call{" "}
                  <span className="whitespace-nowrap">{PHONE_NUMBER}</span> and
                  we will tell you straight whether we can take it.
                </p>
              ) : null}
            </CountyTowns>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default ServiceArea;
