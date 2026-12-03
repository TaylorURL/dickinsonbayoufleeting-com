import PagePlate from "../components/page-bands/PagePlate";
import ServicesRegister from "./services/parts/ServicesRegister";
import LeasePackage from "./services/parts/LeasePackage";
import Faq from "./services/parts/FAQ";
import CtaStrip from "../components/page-bands/CTAStrip";
import Button from "../components/ui/Button";
import { MAIN_ID } from "../constants/landmarks/LandmarkConstants";
import { useSeoMeta } from "../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../constants/routes/RouteConstants";

function ServicesView() {
  useSeoMeta(ROUTE_META.services);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        eyebrow="Services"
        title="Lease the dock. Use the crew as you need it."
        subtitle="What a lease at Dickinson or Freeport carries, and the seven jobs the shore crew already covers on both yards."
      >
        <Button variant="primary" to="/contact">
          Get Lease Terms
        </Button>
        <Button variant="ghost" href="#rates">
          See Lease Rates
        </Button>
      </PagePlate>
      <LeasePackage surface="light" />
      <ServicesRegister surface="dark" />
      <Faq surface="light" />
      <CtaStrip
        title="Take a yard, or just the service."
        body="The lease comes with the crew that works the dock. If you only need one job doing, call and we will say whether it is ours."
        primary={{ label: "Get a Written Quote", to: "/contact" }}
      />
    </main>
  );
}

export default ServicesView;
