import PagePlate from "../../components/page-bands/PagePlate";
import LegalBody from "../../components/legal/LegalBody";
import CTAStrip from "../../components/page-bands/CTAStrip";
import {
  PRIVACY_SECTIONS,
  PRIVACY_UPDATED,
} from "../../constants/legal/LegalConstants";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function PrivacyView() {
  useSEOMeta(ROUTE_META.privacy);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        eyebrow="Privacy"
        title="What we hold, and why."
        subtitle="Two forms, a page counter and an error log. This is the whole of it, in the order it happens."
      />
      <LegalBody
        sections={PRIVACY_SECTIONS}
        updated={PRIVACY_UPDATED}
        label="Privacy Policy"
        id="privacy-body"
      />
      <CTAStrip
        title="Want something removed?"
        body="Call the direct line and ask. There is no form for this and no ticket queue. Whoever picks up handles it."
        primary={{ label: "Get in Touch", to: "/contact" }}
      />
    </main>
  );
}

export default PrivacyView;
