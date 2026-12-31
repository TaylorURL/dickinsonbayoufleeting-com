import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";

// Every tel: link is built here: the shown number has dashes, the dialer needs digits.
export function telHref() {
  return `tel:1${PHONE_NUMBER.replace(/[^0-9]/g, "")}`;
}

// The click tracker matches this host and path, so another spelling goes uncounted.
export function buildMapsHref(address) {
  return `https://maps.google.com/?q=${encodeURIComponent(address)}`;
}

export function buildEmbedSrc(address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
