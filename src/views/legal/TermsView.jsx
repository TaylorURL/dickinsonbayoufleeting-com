import PagePlate from "../../components/page-bands/PagePlate";
import LegalBody from "../../components/legal/LegalBody";
import CTAStrip from "../../components/page-bands/CTAStrip";
import {
  TERMS_SECTIONS,
  TERMS_UPDATED,
} from "../../constants/legal/LegalConstants";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { ROUTE_META } from "../../constants/routes/RouteConstants";

function TermsView() {
  useSEOMeta(ROUTE_META.terms);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        eyebrow="Terms"
        title="Terms of use for this website."
        subtitle="What the pages here mean and what they do not. The lease itself is a separate document, signed for the job."
      />
      <LegalBody
        sections={TERMS_SECTIONS}
        updated={TERMS_UPDATED}
        label="Terms of Use"
        id="terms-body"
      />
      <CTAStrip
        title="Looking for the lease terms?"
        body="Those live in the written agreement for your facility. Call and we will send you the current one."
      />
    </main>
  );
}

export default TermsView;
