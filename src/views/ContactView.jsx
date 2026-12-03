import PagePlate from "../components/page-bands/PagePlate";
import ContactSection from "./contact/parts/ContactSection";
import BeforeYouCall from "./contact/parts/BeforeYouCall";
import Location from "./contact/parts/Location";
import { MAIN_ID } from "../constants/landmarks/LandmarkConstants";
import { useSeoMeta } from "../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../constants/routes/RouteConstants";

function ContactView() {
  useSeoMeta(ROUTE_META.contact);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        eyebrow="Contact"
        title="One number for both yards."
        subtitle="Ask for lease terms, book a yard walk, or check whether a slip is open. The line is answered around the clock; the form reaches whoever is on shift."
      />
      <ContactSection />
      <BeforeYouCall />
      <Location />
    </main>
  );
}

export default ContactView;
