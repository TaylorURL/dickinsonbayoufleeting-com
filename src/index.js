import ReactDOM from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tailwind.css";
import App from "./App";
import { initGoogleTracking } from "./services/tracking/GoogleTrackingService";

// Before the render: the ad click ID is read from the address bar, which the
// router rewrites on the first navigation.
initGoogleTracking();

// A meta tag can't read a CSS variable, so theme-color is copied from the token
// once the stylesheet is in. Until then, color-scheme colors the browser chrome.
function paintBrowserChrome() {
  const ground = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-app-bg")
    .trim();
  if (!ground) return;
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = ground;
}

paintBrowserChrome();

const container = document.getElementById("root");

// Prerendered pages are hydrated. The dev server sends an empty shell, so both
// paths must work.
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, <App />);
} else {
  ReactDOM.createRoot(container).render(<App />);
}
