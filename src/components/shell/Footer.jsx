import { NAV_LINKS } from "../../constants/navigation/NavLinkConstants";
import { FACILITIES } from "../../constants/facilities/FacilityConstants";
import { buildMapsHref, telHref } from "../../utils/contact/ContactLinkUtility";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { HOURS } from "../../constants/hours/HoursConstants";
import { Link } from "../routes/Link";
import { Container } from "../ui/Container";
import Logo from "../ui/Logo";
import { useCurrentYear, YEAR_ID } from "../../hooks/time/useCurrentYear";

const FOOTER_LEGAL = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

const HEADING = "m-0 text-small text-faint";

const FOOT_LINK =
  "inline-flex min-h-control-md items-center rounded-sm border-0 bg-transparent p-0 text-base text-secondary no-underline underline-offset-4 hover:underline";

function Footer({ children }) {
  const year = useCurrentYear();

  // Reduced motion is handled by the root's scroll-behavior.
  const toTop = () => window.scrollTo({ top: 0, left: 0 });

  return (
    <footer id="footer" data-surface="dark" className="relative">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-7 pb-8 pt-9 sm:grid-cols-2 lg:grid-cols-[4fr_2fr_3fr_3fr] lg:pt-10">
        <div className="flex flex-col items-start gap-5">
          <Link
            to="/"
            aria-label="Dickinson Bayou Fleeting, Home"
            className="inline-flex rounded-sm"
          >
            <Logo
              tone="White"
              sizes="(max-width: 899px) 160px, 183px"
              className="h-footer-logo"
            />
          </Link>
          <p className="m-0 max-w-prose-tight text-base text-secondary lg:max-w-[320px]">
            Coastal barge fleeting, marine services, mooring and long-term
            waterfront dock leasing on the upper Texas Gulf Coast.
          </p>
        </div>

        <nav aria-label="Pages" className="flex flex-col items-start gap-2">
          <p className={HEADING}>Pages</p>
          <ul className="m-0 grid w-full list-none grid-cols-2 p-0 sm:grid-cols-1">
            {[{ label: "Home", to: "/" }, ...NAV_LINKS].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={FOOT_LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-2">
          <p className={HEADING}>The yards</p>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {FACILITIES.map((facility) => (
              <li key={facility.id}>
                <address className="flex flex-col not-italic">
                  <span className="font-condensed text-h5 text-primary">
                    {facility.shortName}
                  </span>
                  <a
                    href={buildMapsHref(facility.address)}
                    target="_blank"
                    rel="noreferrer"
                    className={FOOT_LINK}
                  >
                    {facility.address}
                  </a>
                </address>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <p className={HEADING}>One number for both docks</p>
          <a
            href={telHref()}
            className="inline-flex min-h-control-md items-center self-start rounded-sm font-condensed text-h3 tabular-nums text-primary no-underline"
          >
            {PHONE_NUMBER}
          </a>
          <dl aria-label="Hours" className="m-0 flex flex-col gap-2">
            {HOURS.map((h) => (
              <div key={h.label} className="flex flex-wrap gap-x-2 text-base">
                <dt className="text-faint">{h.label}</dt>
                <dd className="m-0 text-secondary">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col items-start justify-between gap-x-6 border-t border-border py-4 xs:flex-row xs:items-center">
          <p className="m-0 text-small text-faint">
            © <span id={YEAR_ID}>{year}</span> Dickinson Bayou Fleeting
          </p>
          <ul
            aria-label="Legal"
            className="m-0 flex list-none flex-wrap items-center gap-6 p-0"
          >
            {FOOTER_LEGAL.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={FOOT_LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={toTop} className={FOOT_LINK}>
                Back to Top
              </button>
            </li>
          </ul>
        </div>
      </Container>

      {children}
    </footer>
  );
}

export default Footer;
