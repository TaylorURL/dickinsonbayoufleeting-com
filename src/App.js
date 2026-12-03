import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import SplitRail from "@taylorurl/split-rail";
import NavBar from "./components/shell/NavBar";
import Footer from "./components/shell/Footer";
import InquiryModal from "./components/inquiries/InquiryModal";
import SiteSearch from "./components/shell/SiteSearch";
import ScrollSpy from "./components/shell/ScrollSpy";
import RouteFallback from "./components/shell/RouteFallback";
import RouteBoundary, {
  clearChunkReloadFlag,
} from "./components/shell/RouteBoundary";
import HomeView from "./views/home/HomeView";
import { RouterProvider, normalisePath } from "./context/routes/RouterContext";
import { useRouter } from "./hooks/routes/useRouter";
import { findRoute } from "./constants/routes/RouteConstants";
import { MAIN_ID } from "./constants/landmarks/LandmarkConstants";
import { submitInquiry } from "./services/inquiries/InquiryFormService";
import { INQUIRY_OPEN } from "./services/inquiries/InquiryOpenService";
import {
  PHONE_NUMBER,
  telHref,
} from "./constants/contact/PhoneNumberConstants";
import { PhoneIcon } from "./components/ui/PhoneIcon";
import { useClickRipple } from "./hooks/effects/useClickRipple";
import { useSearchShortcut } from "./hooks/search/useSearchShortcut";

// Each route is its own chunk, except Home: most visitors land there, and a split
// route costs an extra round trip before it shows.
const ServicesView = lazy(() => import("./views/services/ServicesView"));
const AboutView = lazy(() => import("./views/about/AboutView"));
const ContactView = lazy(() => import("./views/contact/ContactView"));
const PrivacyView = lazy(() => import("./views/legal/PrivacyView"));
const TermsView = lazy(() => import("./views/legal/TermsView"));
const NotFoundView = lazy(() => import("./views/errors/NotFoundView"));

// Probe a few pixels below the nav's live height, so the reading is the band
// under the nav and never the nav itself.
const NAV_SURFACE_PROBE_OFFSET = 6;

// Used only before the bar has been laid out.
const NAV_HEIGHT_FALLBACK = 72;

function readSurfaceUnderNav() {
  if (typeof document === "undefined") return "dark";
  const nav = document.querySelector("[data-nav]");
  const navBottom = nav
    ? nav.getBoundingClientRect().bottom
    : NAV_HEIGHT_FALLBACK;
  const probeY = Math.max(0, navBottom + NAV_SURFACE_PROBE_OFFSET);
  const probeX = Math.min(window.innerWidth / 2, window.innerWidth - 1);

  const stack = document.elementsFromPoint?.(probeX, probeY) ?? [
    document.elementFromPoint(probeX, probeY),
  ];
  for (const el of stack) {
    if (!el) continue;
    if (nav && (el === nav || nav.contains(el))) continue;
    const host = el.closest("[data-surface]");
    if (!host) continue;
    return host.getAttribute("data-surface") === "light" ? "light" : "dark";
  }
  return "dark";
}

function viewFor(path) {
  switch (path) {
    case "/":
      return HomeView;
    case "/services":
      return ServicesView;
    case "/about":
      return AboutView;
    case "/contact":
      return ContactView;
    case "/privacy":
      return PrivacyView;
    case "/terms":
      return TermsView;
    default:
      return NotFoundView;
  }
}

// Fires when the route's view mounts, not its placeholder. Checking the document
// fails: a re-suspending boundary keeps the old main mounted but hidden.
function RouteLanded({ path, onLanded }) {
  useEffect(() => {
    onLanded(path);
  }, [path, onLanded]);
  return null;
}

function PageOutlet({ onLanded }) {
  const { path } = useRouter();
  const View = viewFor(normalisePath(path));
  const hasActions = Boolean(findRoute(normalisePath(path)).actions);

  // The page the document was prerendered for is already drawn, so it skips the
  // entrance hold. Hydration still matches: the build renders from the same path.
  const openedOn = useRef(path);
  const navigated = useRef(false);
  if (path !== openedOn.current) navigated.current = true;
  const entrance = navigated.current ? "animate-arrive" : "animate-arrive-now";

  return (
    <RouteBoundary path={path}>
      <Suspense fallback={<RouteFallback actions={hasActions} />}>
        {/* Keyed to the route so the entrance plays once per landing. */}
        <div key={path} className={`${entrance} motion-reduce:animate-none`}>
          <View />
        </div>
        <RouteLanded path={path} onLanded={onLanded} />
      </Suspense>
    </RouteBoundary>
  );
}

function AppShell() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navSurface, setNavSurface] = useState("dark");
  // Counts route landings. Page measurements key on this, not the path, because
  // the markup arrives after the click, when its chunk does.
  const [landings, setLandings] = useState(0);
  const { path } = useRouter();

  // Focus moves to main on each route change for keyboard and screen-reader
  // users. The opening path counts as already handled.
  const focusedPath = useRef(path);

  const onRouteLanded = useCallback((landedPath) => {
    // A route that loads proves the tab is on the current build again.
    clearChunkReloadFlag();
    setLandings((n) => n + 1);
    if (focusedPath.current === landedPath) return;
    focusedPath.current = landedPath;
    const main = document.getElementById(MAIN_ID);
    if (main) main.focus({ preventScroll: true });
  }, []);

  useClickRipple();
  useSearchShortcut(() => setSearchOpen(true));

  // src/index.js paints the browser chrome from the same theme token.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  useEffect(() => {
    const handler = () => setInquiryOpen(true);
    window.addEventListener(INQUIRY_OPEN, handler);
    return () => window.removeEventListener(INQUIRY_OPEN, handler);
  }, []);

  const recomputeSurface = useCallback(() => {
    setNavSurface(readSurfaceUnderNav());
  }, []);

  // The surface under the nav changes only when a band edge crosses the probe
  // line, so a 1px observer watches that line. New pages mount new bands.
  useEffect(() => {
    recomputeSurface();
    if (typeof IntersectionObserver === "undefined") return undefined;

    let observer = null;
    const attach = () => {
      observer?.disconnect();
      const nav = document.querySelector("[data-nav]");
      const line =
        (nav ? nav.getBoundingClientRect().bottom : NAV_HEIGHT_FALLBACK) +
        NAV_SURFACE_PROBE_OFFSET;
      const below = Math.max(0, window.innerHeight - line - 1);
      const init = { threshold: 0 };
      init.rootMargin = [-line, 0, -below, 0]
        .map((edge) => Math.round(edge) + "px")
        .join(" ");
      observer = new IntersectionObserver(() => recomputeSurface(), init);
      document
        .querySelectorAll("[data-surface], #overview")
        .forEach((band) => observer.observe(band));
      recomputeSurface();
    };

    attach();
    window.addEventListener("resize", attach);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", attach);
    };
  }, [landings, recomputeSurface]);

  const isHome = normalisePath(path) === "/";

  return (
    <div className="isolate">
      <a
        href={`#${MAIN_ID}`}
        className="fixed left-3 top-3 z-modal inline-flex min-h-control-md -translate-y-[calc(100%+theme(spacing.6))] items-center rounded-sm bg-highlight px-5 font-body text-small font-medium text-on-highlight no-underline transition-[transform,opacity] duration-quick ease-settle hover:bg-highlight-hover focus-visible:translate-y-0 focus-visible:shadow-focus focus-visible:outline-none motion-reduce:transition-none"
      >
        Skip to Main Content
      </a>
      <NavBar surface={navSurface} onSearch={() => setSearchOpen(true)} />
      <PageOutlet onLanded={onRouteLanded} />
      {isHome ? <ScrollSpy generation={landings} /> : null}
      <Footer>
        <SplitRail />
      </Footer>

      {/* The shell reserves this bar's height below the footer, so it never
          covers the end of the page. */}
      <a
        href={telHref()}
        className="fixed inset-x-0 bottom-0 z-rail inline-flex min-h-control-lg select-none items-center justify-center gap-3 bg-highlight px-5 pb-[env(safe-area-inset-bottom)] font-body text-small font-medium text-on-highlight no-underline transition-colors duration-quick ease-settle hover:bg-highlight-hover focus-visible:shadow-focus focus-visible:outline-none active:bg-highlight-hover md:hidden"
      >
        <PhoneIcon size={14} className="flex-none" />
        <span className="tabular-nums">Call the Yard · {PHONE_NUMBER}</span>
      </a>
      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      <InquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        onSubmit={submitInquiry}
      />
    </div>
  );
}

// The build passes the path, since a prerender has no address bar; in the
// browser the router reads the location itself.
function App({ path }) {
  return (
    <RouterProvider path={path}>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
