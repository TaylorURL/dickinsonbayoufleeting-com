import { useState } from "react";
import CoastChart from "../../../components/charts/CoastChart";
import Button from "../../../components/ui/Button";
import { Container } from "../../../components/ui/Container";
import { PhoneIcon } from "../../../components/ui/PhoneIcon";
import { PHONE_NUMBER } from "../../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../../utils/contact/ContactLinkUtility";
import { FACILITIES } from "../../../constants/facilities/FacilityConstants";
import { openInquiry } from "../../../services/inquiries/InquiryOpenService";
import YardPanel, { panelId } from "./YardPanel";

// From 1240px the chart fills the band, with the words on the land and the
// panels on the Gulf. Below that the three stack in reading order.
function CoastHero() {
  const [activeId, setActiveId] = useState(null);
  // The yard whose aerial is open, which only the chart changes.
  const [openId, setOpenId] = useState(null);

  function choose(id) {
    setActiveId(id);
    setOpenId(id);
  }

  return (
    <section
      id="overview"
      data-surface="light"
      aria-label="Introduction"
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") choose(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") choose(null);
      }}
      className="relative isolate overflow-clip pt-chrome xl:h-hero"
    >
      <Container className="pb-4 pt-4 xl:pointer-events-none xl:absolute xl:inset-x-0 xl:top-chrome xl:z-raised xl:pt-10">
        <div className="flex flex-col items-start gap-3 xl:pointer-events-auto xl:w-[470px] xl:gap-5">
          <h1 className="m-0 text-hero-mobile text-primary xl:text-hero">
            <span className="block">Lease the yard.</span>{" "}
            <span className="block">The crew comes with it.</span>
          </h1>
          <p className="m-0 max-w-prose text-base text-secondary xl:max-w-[min(400px,calc(100vw-910px))] xl:text-lead">
            Barge fleeting and dock leases on the Texas Gulf Coast: five gated
            acres, a slip held for the term, and line handling on the dock.
          </p>
          <div className="hidden items-center gap-5 pt-1 xl:flex">
            <Button variant="primary" href="/contact" onClick={openInquiry}>
              Get Lease Terms
            </Button>
            <a
              href={telHref()}
              className="inline-flex min-h-control-md items-center gap-2 rounded-sm text-lead font-semibold tabular-nums text-primary no-underline"
            >
              <PhoneIcon size={18} className="flex-none" />
              {PHONE_NUMBER}
            </a>
          </div>
        </div>
      </Container>

      <CoastChart
        activeId={activeId}
        onSelect={choose}
        hrefFor={(facility) => `#${panelId(facility)}`}
        priority
        className="h-chart-band border-y border-border-strong xl:absolute xl:inset-0 xl:z-behind xl:h-auto xl:border-t-0"
      />

      <Container className="xl:pointer-events-none xl:absolute xl:inset-x-0 xl:bottom-6">
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 sm:gap-x-6 xl:pointer-events-auto xl:ml-auto xl:w-[336px] xl:grid-cols-[minmax(0,1fr)] xl:gap-y-3">
          {FACILITIES.map((facility) => (
            <YardPanel
              key={facility.id}
              facility={facility}
              state={
                !openId ? "idle" : openId === facility.id ? "open" : "shut"
              }
              onSelect={setActiveId}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CoastHero;
