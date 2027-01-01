import { SITE_ORIGIN } from "../../constants/site/SiteConstants";

// The build writes this tag into each page's head. The hook finds it by this id
// and replaces it on each route, so a page never holds two trails.
export const BREADCRUMB_SCRIPT_ID = "breadcrumb-schema";

export function breadcrumbSchema(route) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_ORIGIN}${route.path}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_ORIGIN}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: route.label,
        item: `${SITE_ORIGIN}${route.path}`,
      },
    ],
  };
}
