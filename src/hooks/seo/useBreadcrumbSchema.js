import { useEffect } from "react";
import {
  BREADCRUMB_SCRIPT_ID,
  breadcrumbSchema,
} from "../../utils/seo/BreadcrumbSchemaUtility";

// Built from the same route object as the visible trail, so the two match.
export function useBreadcrumbSchema(route) {
  useEffect(() => {
    const remove = () => {
      const stale = document.getElementById(BREADCRUMB_SCRIPT_ID);
      if (stale) stale.remove();
    };
    if (!route) {
      remove();
      return undefined;
    }
    let script = document.getElementById(BREADCRUMB_SCRIPT_ID);
    if (!script) {
      script = document.createElement("script");
      script.id = BREADCRUMB_SCRIPT_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(breadcrumbSchema(route));
    return remove;
  }, [route]);
}
