import LeaseComparison from "./parts/LeaseComparison";
import ServicesRegister from "./parts/ServicesRegister";
import FAQ from "./parts/FAQ";
import CTAStrip from "../../components/page-bands/CTAStrip";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function ServicesView() {
  useSEOMeta(ROUTE_META.services);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <LeaseComparison />
      <ServicesRegister />
      <FAQ />
      <CTAStrip
        title="Take a yard, or just the service."
        body="The lease comes with the crew that works the dock. If you only need one job doing, call and we will say whether it is ours."
        primary={{ label: "Get a Written Quote", to: "/contact" }}
      />
    </main>
  );
}

export default ServicesView;
