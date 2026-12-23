import PagePlate from "../../components/page-bands/PagePlate";
import AboutStory from "./parts/AboutStory";
import AboutTimeline from "./parts/AboutTimeline";
import AboutValues from "./parts/AboutValues";
import ServiceArea from "./parts/ServiceArea";
import CTAStrip from "../../components/page-bands/CTAStrip";
import Button from "../../components/ui/Button";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function AboutView() {
  useSEOMeta(ROUTE_META.about);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        title="The people who will be on your dock."
        subtitle="Two yards on the upper Texas Gulf Coast, and a shore crew already on site at both of them."
      >
        <Button variant="primary" to="/contact">
          Get Lease Terms
        </Button>
        <Button variant="ghost" to="/services">
          See All Services
        </Button>
      </PagePlate>
      <AboutStory />
      <AboutValues />
      <AboutTimeline />
      <ServiceArea />
      <CTAStrip
        title="Come and walk the yard."
        body="Operators see either dock before signing anything. Call ahead and we will have the person who works it there to walk it with you."
        primary={{ label: "Book a Yard Walk", to: "/contact" }}
      />
    </main>
  );
}

export default AboutView;
