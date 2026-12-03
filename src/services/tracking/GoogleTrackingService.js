// Sends nothing until an ID in TrackingConfig is filled in; an empty conversion
// label turns off only that action.
import {
  ADS_CONVERSION_LABELS,
  CALL_VALUE,
  CONVERSION_CURRENCY,
  GA4_EVENTS,
  GA4_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  INQUIRY_VALUE,
} from "../../constants/tracking/TrackingConfig";

const GTAG_SRC = "https://www.googletagmanager.com/gtag/js";

// Without gclid, a visit can still come from an ad: some browsers send wbraid or gbraid instead.
const CLICK_ID_PARAMS = ["gclid", "wbraid", "gbraid"];

// Kept for the tab because the router drops the query string on the first navigation.
const CLICK_ID_KEY = "dbf.click_id";

const MAPS_HREF =
  /^https?:\/\/(?:www\.)?(?:maps\.google\.|google\.[a-z.]+\/maps)/i;

let started = false;

function gtag() {
  // gtag needs the `arguments` object itself; an array from ...rest is dropped.
  window.dataLayer.push(arguments);
}

function readClickId() {
  try {
    const params = new URL(window.location.href).searchParams;
    for (const name of CLICK_ID_PARAMS) {
      const value = params.get(name);
      if (value) return `${name}:${value}`;
    }
  } catch (ignored) {
    // An address the browser can't parse has no click ID.
  }
  return "";
}

function captureClickId() {
  const found = readClickId();
  if (!found) return;
  try {
    window.sessionStorage.setItem(CLICK_ID_KEY, found);
  } catch (ignored) {
    // Storage is blocked, so there is nothing to keep it in.
  }
}

// The ad click as "<parameter>:<value>", or "" when there was none or storage is blocked.
export function clickId() {
  try {
    return window.sessionStorage.getItem(CLICK_ID_KEY) || "";
  } catch (ignored) {
    return "";
  }
}

// Google drops phone numbers not in E.164. Ten digits are read as US; longer
// numbers are assumed to have a country code.
function toE164(phone) {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  if (!digits) return "";
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

function sendAdsConversion(action, params) {
  const label = ADS_CONVERSION_LABELS[action];
  if (!GOOGLE_ADS_ID || !label) return;
  gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
    ...params,
  });
}

// send_to keeps a GA4 event out of the Ads account.
function sendGa4Event(action, params) {
  if (!GA4_MEASUREMENT_ID) return;
  gtag("event", GA4_EVENTS[action], {
    send_to: GA4_MEASUREMENT_ID,
    ...params,
  });
}

// Call only for an inquiry the office received. Contact details go up first for
// enhanced conversions; gtag hashes them in the browser.
export function trackInquiry(values) {
  if (!started) return;
  const email = String((values && values.email) || "")
    .trim()
    .toLowerCase();
  const phone = toE164(values && values.phone);
  if (GOOGLE_ADS_ID && (email || phone)) {
    const userData = {};
    if (email) userData.email = email;
    if (phone) userData.phone_number = phone;
    gtag("set", "user_data", userData);
  }
  const payload = { value: INQUIRY_VALUE, currency: CONVERSION_CURRENCY };
  sendAdsConversion("inquiry", payload);
  sendGa4Event("inquiry", payload);
}

function trackCall() {
  if (!started) return;
  const payload = { value: CALL_VALUE, currency: CONVERSION_CURRENCY };
  sendAdsConversion("call", payload);
  sendGa4Event("call", payload);
}

// No value: pricing map clicks like leads would teach the bidder to buy map clicks.
function trackDirections() {
  if (!started) return;
  sendAdsConversion("directions", {});
  sendGa4Event("directions", {});
}

// One capture-phase listener counts every tel: and map link, so links need no
// handler of their own.
function onDocumentClick(event) {
  const target = event.target;
  const link = target && target.closest ? target.closest("a[href]") : null;
  if (!link) return;
  const href = link.getAttribute("href") || "";
  if (href.startsWith("tel:")) {
    trackCall();
  } else if (MAPS_HREF.test(href)) {
    trackDirections();
  }
}

// Run before the first render, while the click ID is still in the address bar.
// Safe to call twice.
export function initGoogleTracking() {
  if (started || typeof window === "undefined") return;
  captureClickId();
  if (!GOOGLE_ADS_ID && !GA4_MEASUREMENT_ID) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  gtag("js", new Date());
  if (GOOGLE_ADS_ID) {
    gtag("config", GOOGLE_ADS_ID, { allow_enhanced_conversions: true });
  }
  if (GA4_MEASUREMENT_ID) {
    gtag("config", GA4_MEASUREMENT_ID);
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `${GTAG_SRC}?id=${GOOGLE_ADS_ID || GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);
  document.addEventListener("click", onDocumentClick, true);
}
