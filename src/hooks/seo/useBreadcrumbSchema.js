import { useEffect } from "react";
import { SITE_ORIGIN } from "../../constants/site/SiteConstants";

// One script tag, replaced on each route and removed on routes with no trail.
const SCRIPT_ID = "breadcrumb-schema";

function buildList(route) {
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

// Built from the same route object as the visible trail, so the two match.
export function useBreadcrumbSchema(route) {
  useEffect(() => {
    const remove = () => {
      const stale = document.getElementById(SCRIPT_ID);
      if (stale) stale.remove();
    };
    if (!route) {
      remove();
      return undefined;
    }
    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildList(route));
    return remove;
  }, [route]);
}
