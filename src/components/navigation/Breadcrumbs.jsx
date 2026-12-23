import { Link } from "../routes/Link";
import { ROUTES } from "../../constants/routes/RouteConstants";
import { useRouter } from "../../hooks/routes/useRouter";
import { normalisePath } from "../../context/routes/RouterContext";
import { useBreadcrumbSchema } from "../../hooks/seo/useBreadcrumbSchema";

// A path with no route shows no trail: the 404 uses this header too.
const LABEL = "font-body text-micro";

function Breadcrumbs() {
  const { path } = useRouter();
  const current = ROUTES.find(
    (route) => route.path !== "/" && route.path === normalisePath(path),
  );
  useBreadcrumbSchema(current);
  if (!current) return null;

  return (
    <nav className="self-start" aria-label="Breadcrumb">
      <ol className="m-0 flex list-none flex-wrap items-center gap-3 p-0">
        <li className="inline-flex items-center gap-3">
          <Link
            to="/"
            className={`${LABEL} -my-3 inline-flex min-h-control-md items-center text-faint no-underline transition-colors duration-quick ease-settle hover:text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-highlight`}
          >
            Home
          </Link>
        </li>
        <li className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-rule-crumb flex-none bg-border-strong"
          />
          <span className={`${LABEL} text-secondary`} aria-current="page">
            {current.label}
          </span>
        </li>
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
