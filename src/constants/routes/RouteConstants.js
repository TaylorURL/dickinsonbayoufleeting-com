import { SITE_ORIGIN } from "../site/SiteConstants";

// Each route's head lives here, not in its view, because the build stamps every
// page's head before any view runs.
// `placeholder` shapes the route's loading frame, and its fields are the props
// of RouteFallback.
function route({ path, title, description, ...rest }) {
  return {
    path,
    ...rest,
    meta: {
      title,
      description,
      canonical: `${SITE_ORIGIN}${path}`,
    },
  };
}

export const ROUTES = [
  route({
    path: "/",
    label: "Home",
    id: "home",
    title: "Gulf Coast Dock Space for Lease | Dickinson Bayou Fleeting",
    description:
      "Five-acre gated waterfront yards, long-term lease: Dickinson on Galveston Bay, Freeport on the GIWW. Bulkhead frontage, shore crew on site, from $4,100 a month.",
  }),
  route({
    path: "/services",
    label: "Services",
    id: "services",
    placeholder: { table: true },
    title: "Dock Lease Rates & Marine Services | Dickinson Bayou Fleeting",
    description:
      "Monthly lease rates for the Dickinson and Freeport yards, what each lease carries, and the seven jobs the shore crew covers on both docks.",
  }),
  route({
    path: "/about",
    label: "About",
    id: "about",
    placeholder: { actions: 2, longTitle: true },
    title: "Who Runs the Yards | Dickinson Bayou Fleeting",
    description:
      "Dickinson Bayou Fleeting is a small coastal fleeting company: two yards on the upper Texas Gulf Coast and a shore crew close enough to reach either dock.",
  }),
  route({
    path: "/contact",
    label: "Contact",
    id: "contact",
    placeholder: { actions: 1, longLede: true },
    title: "Ask About a Dock Lease | Dickinson Bayou Fleeting",
    description:
      "One number covers both barge fleeting yards, Dickinson and Freeport. Call 713-859-0169 or send the form for lease terms, a yard walk, or whether a slip is open.",
  }),
  route({
    path: "/privacy",
    label: "Privacy",
    id: "privacy",
    title: "Privacy Policy | Dickinson Bayou Fleeting",
    description:
      "An inquiry form, a page counter and an error log are everything this site collects. What each holds, how it is stored and how to have it removed.",
  }),
  route({
    path: "/terms",
    label: "Terms",
    id: "terms",
    title: "Terms of Use | Dickinson Bayou Fleeting",
    description:
      "These terms are the rules for use of this website. The lease itself is a separate agreement, signed for a slip or a yard at either facility.",
  }),
];

export const ROUTE_META = Object.fromEntries(ROUTES.map((r) => [r.id, r.meta]));

// Unknown paths get a 404 from vercel.json; noindex covers hosts that answer
// 200 instead. A null canonical keeps a miss from claiming the home page's URL.
export const NOT_FOUND_META = {
  title: "Page Not Found | Dickinson Bayou Fleeting",
  description:
    "The address you followed does not match a page on this site. Every page we publish is linked below, and a call will point you the rest of the way.",
  canonical: null,
  robots: "noindex,follow",
};

export function findRoute(pathname) {
  if (!pathname) return ROUTES[0];
  const clean =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return ROUTES.find((r) => r.path === clean) || ROUTES[0];
}
