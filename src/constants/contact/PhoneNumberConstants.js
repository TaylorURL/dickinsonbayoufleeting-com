export const PHONE_NUMBER = "713-859-0169";

// Every tel: link is built here: the shown number has dashes, the dialer needs digits.
export function telHref(phone = PHONE_NUMBER) {
  return `tel:1${String(phone).replace(/[^0-9]/g, "")}`;
}

// Every map link is built here so all three places spell it the same. The click
// tracker matches this host and path, so don't change them.
export function buildMapsHref(address) {
  return `https://maps.google.com/?q=${encodeURIComponent(address)}`;
}

export function buildEmbedSrc(address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
