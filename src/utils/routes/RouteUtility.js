import { ROUTES } from "../../constants/routes/RouteConstants";

export function normalisePath(p) {
  if (!p) return "/";
  if (p.length > 1 && p.endsWith("/")) return p.slice(0, -1);
  return p;
}

export function findRoute(pathname) {
  if (!pathname) return ROUTES[0];
  const clean =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return ROUTES.find((r) => r.path === clean) || ROUTES[0];
}
