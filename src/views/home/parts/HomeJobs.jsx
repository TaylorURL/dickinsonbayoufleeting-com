import { AerialFigure } from "../../../components/ui/AerialFigure";
import { ArrowRightIcon } from "../../../components/ui/ArrowRightIcon";
import Button from "../../../components/ui/Button";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";
import { Link } from "../../../components/routes/Link";
import { JOB_AERIALS } from "../../../constants/facilities/AerialConstants";
import { JOB_GROUPS } from "../../../constants/services/ServiceConstants";

function HomeJobs() {
  return (
    <Section id="services" aria-label="What we do" className="bg-bg-deep">
      <Container className="flex flex-col gap-7 md:gap-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHead
            title="The dock is already staffed."
            subtitle="The crew that works both yards covers all seven jobs, on site whether your lease uses them or not."
          />
          <Button to="/services" className="w-full xs:w-auto">
            See All Services
          </Button>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-8 md:grid-cols-2">
          {JOB_GROUPS.map((group) => (
            <div key={group.id} className="flex min-w-0 flex-col gap-5">
              <AerialFigure
                aerial={JOB_AERIALS[group.id]}
                sizes="(max-width: 899px) 100vw, 608px"
              />
              <div>
                <h3 className="m-0 text-h3 text-primary">{group.heading}</h3>
                <ul className="m-0 mt-3 list-none border-t border-border-strong p-0">
                  {group.jobs.map((job) => (
                    <li
                      key={job.id}
                      id={job.id}
                      className="border-b border-border-strong"
                    >
                      <Link
                        to={`/services#${job.id}`}
                        className="group flex min-h-control-md items-center justify-between gap-4 rounded-sm py-3 no-underline"
                      >
                        <span className="flex min-w-0 flex-col">
                          <span className="text-base font-semibold text-primary">
                            {job.name}
                          </span>
                          <span className="text-small text-secondary">
                            {job.hint}
                          </span>
                        </span>
                        <ArrowRightIcon
                          size={18}
                          className="flex-none text-faint transition-transform duration-quick ease-settle group-hover:translate-x-1 motion-reduce:transition-none"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomeJobs;
