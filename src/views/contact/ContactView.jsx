import PagePlate from "../../components/page-bands/PagePlate";
import { PhoneIcon } from "../../components/ui/PhoneIcon";
import ContactSection from "./parts/ContactSection";
import BeforeYouCall from "./parts/BeforeYouCall";
import Location from "./parts/Location";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function ContactView() {
  useSEOMeta(ROUTE_META.contact);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        title="One number for both yards."
        subtitle="Ask for lease terms, book a yard walk, or check whether a slip is open. Phone is fastest: the line is answered around the clock. The form reaches whoever is on shift."
      >
        <a
          href={telHref()}
          className="inline-flex min-h-control-lg items-center gap-3 self-start whitespace-nowrap rounded-sm font-condensed text-figure tabular-nums text-primary no-underline"
        >
          <PhoneIcon size={26} className="flex-none" />
          {PHONE_NUMBER}
        </a>
      </PagePlate>
      <ContactSection />
      <BeforeYouCall />
      <Location />
    </main>
  );
}

export default ContactView;
