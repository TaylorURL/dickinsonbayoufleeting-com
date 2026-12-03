// An empty ID turns that piece off: no script loads and nothing is sent. A
// conversion label is the part after the slash in "AW-123456789/AbC-1_dEf".

export const GOOGLE_ADS_ID = "";

export const GA4_MEASUREMENT_ID = "";

export const ADS_CONVERSION_LABELS = {
  inquiry: "",
  call: "",
  directions: "",
};

// generate_lead is a GA4 recommended event; the other two are custom names.
export const GA4_EVENTS = {
  inquiry: "generate_lead",
  call: "call_click",
  directions: "directions_click",
};

export const CONVERSION_CURRENCY = "USD";

// Placeholder: one month of the Dickinson rate. It assumes every inquiry
// becomes a lease, so Ads return figures will read high until it's replaced.
export const INQUIRY_VALUE = 4100;

export const CALL_VALUE = INQUIRY_VALUE;
