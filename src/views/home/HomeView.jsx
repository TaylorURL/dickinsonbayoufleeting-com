import CoastHero from "./parts/CoastHero";
import YardStrips from "./parts/YardStrips";
import HomeJobs from "./parts/HomeJobs";
import CTAStrip from "../../components/page-bands/CTAStrip";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function HomeView() {
  useSEOMeta(ROUTE_META.home);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <CoastHero />
      <YardStrips />
      <HomeJobs />
      <CTAStrip
        title="Walk the yard before you sign."
        body="Operators can see either dock before anything is signed. Call ahead and we will have the person who works it there to walk it with you."
        primary={{ label: "Book a Yard Walk", to: "/contact" }}
      />
    </main>
  );
}

export default HomeView;
