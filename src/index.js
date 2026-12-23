import ReactDOM from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tailwind.css";
import App from "./App";
import { initGoogleTracking } from "./services/tracking/GoogleTrackingService";

// Before the render: the ad click ID is read from the address bar, which the
// router rewrites on the first navigation.
initGoogleTracking();

const container = document.getElementById("root");

// Prerendered pages are hydrated. The dev server sends an empty shell, so both
// paths must work.
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, <App />);
} else {
  ReactDOM.createRoot(container).render(<App />);
}
