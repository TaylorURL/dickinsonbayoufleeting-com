import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const RouterContext = createContext(null);

function readLocation() {
  if (typeof window === "undefined") {
    return { path: "/", hash: "" };
  }
  return { path: window.location.pathname, hash: window.location.hash };
}

// How long to wait for an anchor on a route whose chunk is still loading.
const ANCHOR_WAIT_MS = 2000;

function stillness() {
  return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// Computed by hand, not with scrollIntoView: a section that hasn't rendered yet
// (content-visibility: auto) doesn't always scroll when asked.
function anchorTarget(el) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const furthest = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const wanted = el.getBoundingClientRect().top + window.scrollY - margin;
  return Math.min(Math.max(0, wanted), furthest);
}

function scrollToAnchor(id, fromAnotherRoute) {
  if (!fromAnotherRoute) {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: anchorTarget(el),
        left: 0,
        behavior: stillness() ? "instant" : "smooth",
      });
    }
    return;
  }

  // From another route, jump to the top first: the browser won't hold the old
  // offset there while the new page grows.
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  // Then re-measure every frame until the section exists and the scroll has
  // stayed on it for two frames, since the page keeps growing.
  const deadline = performance.now() + ANCHOR_WAIT_MS;
  let holds = 0;
  const look = () => {
    const el = document.getElementById(id);
    if (el) {
      const target = anchorTarget(el);
      if (Math.abs(window.scrollY - target) > 1) {
        window.scrollTo({ top: target, left: 0, behavior: "instant" });
        holds = 0;
      } else if (++holds >= 2) {
        return;
      }
    }
    if (performance.now() < deadline) requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
}

// The build passes the path (a prerender has no address bar); the browser reads
// the location.
export function RouterProvider({ children, path: initialPath }) {
  const [{ path, hash }, setLocation] = useState(() =>
    initialPath ? { path: initialPath, hash: "" } : readLocation(),
  );

  useEffect(() => {
    const onPop = () => setLocation(readLocation());
    window.addEventListener("popstate", onPop);
    window.addEventListener("routerchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("routerchange", onPop);
    };
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const { replace = false, scroll = true } = options;
    const url = new URL(to, window.location.origin);
    const samePath = url.pathname === window.location.pathname;
    const sameHash = url.hash === window.location.hash;

    if (samePath && sameHash) {
      // Clicking the current location still scrolls to the top or to its anchor.
      if (url.hash) {
        const el = document.getElementById(url.hash.slice(1));
        if (el) {
          el.scrollIntoView({
            behavior: stillness() ? "instant" : "smooth",
            block: "start",
          });
        }
      } else if (scroll) {
        window.scrollTo({
          top: 0,
          behavior: stillness() ? "instant" : "smooth",
        });
      }
      return;
    }

    const method = replace ? "replaceState" : "pushState";
    window.history[method]({}, "", url.pathname + url.search + url.hash);
    setLocation({ path: url.pathname, hash: url.hash });
    window.dispatchEvent(new Event("routerchange"));

    if (url.hash) {
      scrollToAnchor(url.hash.slice(1), !samePath);
    } else if (scroll) {
      // Dropping the anchor means the top of the page.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  const value = useMemo(
    () => ({ path, hash, navigate }),
    [path, hash, navigate],
  );
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within RouterProvider");
  return ctx;
}

export function normalisePath(p) {
  if (!p) return "/";
  if (p.length > 1 && p.endsWith("/")) return p.slice(0, -1);
  return p;
}
