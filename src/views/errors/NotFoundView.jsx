import PagePlate from "../../components/page-bands/PagePlate";
import CTAStrip from "../../components/page-bands/CTAStrip";
import { NAV_LINKS } from "../../constants/navigation/NavLinkConstants";
import { Link } from "../../components/routes/Link";
import { ArrowRightIcon } from "../../components/ui/ArrowRightIcon";
import Button from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Section } from "../../components/ui/Section";
import { SectionHead } from "../../components/ui/SectionHead";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import { useSEOMeta } from "../../hooks/seo/useSEOMeta";
import { NOT_FOUND_META } from "../../constants/routes/RouteConstants";

const PAGE_NOTES = {
  "/services":
    "Monthly rates for both yards, and the seven jobs the crew covers.",
  "/contact#location":
    "Dickinson on Galveston Bay, Freeport on the Gulf Intracoastal Waterway.",
  "/about": "Who runs the yards, and how the operation got here.",
  "/contact": "Ask for lease terms, book a yard walk, or check a slip.",
};

function NotFoundView() {
  useSEOMeta(NOT_FOUND_META);
  return (
    <main id={MAIN_ID} tabIndex={-1}>
      <PagePlate
        title="That page is not at this dock."
        subtitle="The address does not match anything on the site. Everything we publish is one of the four below."
      >
        <Button variant="primary" to="/">
          Back to Home
        </Button>
        <Button variant="ghost" to="/contact">
          Contact the Yard
        </Button>
      </PagePlate>

      <Section aria-label="Site Pages">
        <Container className="flex flex-col gap-6 md:gap-8">
          <SectionHead title="Every page on the site." />
          <ul className="m-0 list-none border-t border-border-strong p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.to} className="border-b border-border-strong">
                <Link
                  to={link.to}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 rounded-sm py-4 no-underline md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)_auto] md:gap-x-grid-gutter md:py-5"
                >
                  <span className="font-condensed text-h3 text-primary underline-offset-4 group-hover:underline">
                    {link.label}
                  </span>
                  <span className="col-start-1 text-base text-secondary md:col-start-2">
                    {PAGE_NOTES[link.to]}
                  </span>
                  <ArrowRightIcon
                    size={20}
                    className="col-start-2 row-span-2 row-start-1 text-primary transition-transform duration-quick ease-settle group-hover:translate-x-1 motion-reduce:transition-none md:col-start-3 md:row-span-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CTAStrip
        picture={false}
        title="Tell us what you were after."
        body="If a link sent you here, say where it was and we will fix it. The direct line is faster than the form."
        primary={{ label: "Get in Touch", to: "/contact" }}
      />
    </main>
  );
}

export default NotFoundView;
