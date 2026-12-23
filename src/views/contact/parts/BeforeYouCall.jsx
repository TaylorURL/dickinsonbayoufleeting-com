import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";

const LEASE_STEPS = [
  {
    title: "Call",
    body: "Somebody who works the dock picks up and tells you on the spot whether the space you want exists.",
  },
  {
    title: "Walk the yard",
    body: "Come and see either dock before anything is signed. We will have the person who works it there to walk it with you.",
  },
  {
    title: "Terms in writing",
    body: "We send lease terms inside one business day, with the rate and what the term carries stated on them.",
  },
  {
    title: "Tie up",
    body: "Once the paperwork is back the slip is yours and the shore crew is expecting you.",
  },
];

const PAPERWORK = [
  {
    title: "Barge particulars",
    body: "Dimensions, draft, and the reach your tow runs. We send the template if you do not have one.",
  },
  {
    title: "Certificate of insurance",
    body: "Current, with the coverage your own operation carries.",
  },
  {
    title: "Customer agreement",
    body: "Ours, signed. We send the template if you do not have one.",
  },
];

function BeforeYouCall() {
  return (
    <Section
      id="before-you-call"
      aria-label="Before you call"
      className="bg-bg-deep"
    >
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-8 md:grid-cols-12 md:gap-y-9">
        <div className="md:col-span-12">
          <SectionHead
            title="How a lease actually starts."
            subtitle="Four steps, none of them a meeting. The paperwork is all we ask for, and two of the three are ours to send."
          />
        </div>

        <ol className="m-0 list-none border-t border-primary p-0 md:col-span-7">
          {LEASE_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-3 gap-y-1 border-b border-border py-4 lg:grid-cols-[32px_144px_minmax(0,1fr)]"
            >
              <span
                aria-hidden="true"
                className="font-condensed text-h4 tabular-nums text-faint"
              >
                {index + 1}
              </span>
              <h3 className="m-0 text-h4 text-primary">{step.title}</h3>
              <p className="col-start-2 m-0 text-base text-secondary lg:col-start-3">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="border-t border-primary md:col-span-5 md:ml-7">
          <h3 className="m-0 border-b border-border py-4 text-h4 text-primary">
            What to have ready
          </h3>
          <dl className="m-0">
            {PAPERWORK.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-1 border-b border-border py-4"
              >
                <dt className="text-small-strong text-primary">{item.title}</dt>
                <dd className="m-0 text-base text-secondary">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}

export default BeforeYouCall;
