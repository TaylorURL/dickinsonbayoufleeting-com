import { useEffect } from "react";
import { AerialFigure } from "../../../components/ui/AerialFigure";
import { Container } from "../../../components/ui/Container";
import { Disclosure } from "../../../components/ui/Disclosure";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";
import { DOCK_AERIAL } from "../../../constants/facilities/AerialConstants";
import {
  JOB_GROUPS,
  SERVICES,
} from "../../../constants/services/ServiceConstants";
import { useRouter } from "../../../hooks/routes/useRouter";

// The nav and the search link straight to a job by its id, so arriving on one
// opens it. Opening it closes another row, which moves the page, so the scroll
// is set again after.
function useOpenedByAnchor() {
  const { hash } = useRouter();
  useEffect(() => {
    const id = hash.slice(1);
    if (!SERVICES.some((service) => service.id === id)) return;
    const row = document.getElementById(id);
    if (!row) return;
    row.open = true;
    row.scrollIntoView({ block: "start" });
  }, [hash]);
}

function ServicesRegister() {
  useOpenedByAnchor();

  return (
    <Section id="services-detail" aria-label="Services" className="bg-bg-deep">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-anchor lg:self-start">
          <SectionHead
            title="Seven jobs the crew already covers."
            subtitle="A lease here comes with the people who work the dock. Anything not on the list, call and ask."
          />
          <AerialFigure
            aerial={DOCK_AERIAL}
            sizes="(max-width: 1079px) 100vw, 480px"
          />
        </div>

        <div className="flex flex-col gap-7">
          {JOB_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="m-0 border-b border-primary pb-3 text-h3 text-primary">
                {group.heading}
              </h3>
              {group.jobs.map((job) => (
                <Disclosure
                  key={job.id}
                  id={job.id}
                  name="job"
                  open={job.id === SERVICES[0].id}
                  summary={
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex flex-col justify-between gap-x-5 sm:flex-row sm:items-baseline">
                        <span className="text-lead font-semibold text-primary">
                          {job.name}
                        </span>
                        <span className="text-small text-faint">
                          {job.meta}
                        </span>
                      </span>
                      <span className="max-w-prose text-base text-secondary">
                        {job.summary}
                      </span>
                    </span>
                  }
                >
                  <p className="m-0 max-w-prose pb-5 text-base text-primary">
                    {job.detail}
                  </p>
                </Disclosure>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default ServicesRegister;
