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
import RouteFallback from "./components/shell/RouteFallback";
import RouteBoundary, {
  clearChunkReloadFlag,
} from "./components/shell/RouteBoundary";
import HomeView from "./views/home/HomeView";
import { RouterProvider } from "./context/routes/RouterContext";
import { findRoute, normalisePath } from "./utils/routes/RouteUtility";
import { useRouter } from "./hooks/routes/useRouter";
import { MAIN_ID } from "./constants/landmarks/LandmarkConstants";
import { INQUIRY_OPEN } from "./services/inquiries/InquiryOpenService";
import { PHONE_NUMBER } from "./constants/contact/PhoneNumberConstants";
import { telHref } from "./utils/contact/ContactLinkUtility";
import { PhoneIcon } from "./components/ui/PhoneIcon";
import { useSearchShortcut } from "./hooks/search/useSearchShortcut";

// Each route is its own chunk, except Home: most visitors land there, and a split
// route costs an extra round trip before it shows.
const ServicesView = lazy(() => import("./views/services/ServicesView"));
const AboutView = lazy(() => import("./views/about/AboutView"));
const ContactView = lazy(() => import("./views/contact/ContactView"));
const PrivacyView = lazy(() => import("./views/legal/PrivacyView"));
const TermsView = lazy(() => import("./views/legal/TermsView"));
const NotFoundView = lazy(() => import("./views/errors/NotFoundView"));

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

function PageOutlet({ onLanded, holdsNote }) {
  const { path } = useRouter();
  const View = viewFor(normalisePath(path));
  const { placeholder } = findRoute(normalisePath(path));

  // The page the document was prerendered for is already drawn, so only later
  // pages fade in.
  const openedOn = useRef(path);
  const navigated = useRef(false);
  if (path !== openedOn.current) navigated.current = true;
  const entrance = navigated.current
    ? "animate-arrive motion-reduce:animate-none"
    : undefined;

  return (
    <RouteBoundary path={path} holdsNote={holdsNote}>
      <Suspense fallback={<RouteFallback {...placeholder} />}>
        {/* Keyed to the route so the entrance plays once per landing. */}
        <div key={path} className={entrance}>
          <View />
        </div>
        <RouteLanded path={path} onLanded={onLanded} />
      </Suspense>
    </RouteBoundary>
  );
}

function AppShell() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryYard, setInquiryYard] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const { path } = useRouter();

  // Whether the inquiry dialog holds text that has not been sent. A ref, so
  // typing does not draw the page again.
  const unsentNote = useRef(false);
  const holdsNote = useCallback(() => unsentNote.current, []);
  const onUnsentChange = useCallback((unsent) => {
    unsentNote.current = unsent;
  }, []);

  // Focus moves to main on each route change for keyboard and screen-reader
  // users. The opening path counts as already handled.
  const focusedPath = useRef(path);

  const onRouteLanded = useCallback((landedPath) => {
    // A route that loads proves the tab is on the current build again.
    clearChunkReloadFlag();
    if (focusedPath.current === landedPath) return;
    focusedPath.current = landedPath;
    const main = document.getElementById(MAIN_ID);
    if (main) main.focus({ preventScroll: true });
  }, []);

  useSearchShortcut(() => setSearchOpen(true));

  useEffect(() => {
    const handler = (event) => {
      setInquiryYard(event.detail.yard);
      setInquiryOpen(true);
    };
    window.addEventListener(INQUIRY_OPEN, handler);
    return () => window.removeEventListener(INQUIRY_OPEN, handler);
  }, []);

  return (
    <div className="isolate">
      <a
        href={`#${MAIN_ID}`}
        className="fixed left-3 top-3 z-modal inline-flex min-h-control-md -translate-y-[calc(100%+theme(spacing.6))] items-center rounded-sm bg-highlight px-5 font-body text-small font-medium text-on-highlight no-underline transition-[transform,opacity] duration-quick ease-settle hover:bg-highlight-hover focus-visible:translate-y-0 focus-visible:shadow-focus focus-visible:outline-none motion-reduce:transition-none"
      >
        Skip to Main Content
      </a>
      <NavBar onSearch={() => setSearchOpen(true)} />
      <PageOutlet onLanded={onRouteLanded} holdsNote={holdsNote} />
      <Footer>
        <SplitRail />
      </Footer>

      {/* The shell reserves this bar's height below the footer, so it never
          covers the end of the page. */}
      <a
        href={telHref()}
        className="fixed inset-x-0 bottom-0 z-rail inline-flex min-h-control-lg select-none items-center justify-center gap-3 bg-highlight px-5 pb-[env(safe-area-inset-bottom)] font-body text-base font-semibold text-on-highlight no-underline transition-colors duration-quick ease-settle hover:bg-highlight-hover focus-visible:shadow-focus focus-visible:outline-none active:bg-highlight-hover md:hidden"
      >
        <PhoneIcon size={18} className="flex-none" />
        <span className="tabular-nums">Call the Yard {PHONE_NUMBER}</span>
      </a>
      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      <InquiryModal
        open={inquiryOpen}
        yard={inquiryYard}
        onClose={() => setInquiryOpen(false)}
        onUnsentChange={onUnsentChange}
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
