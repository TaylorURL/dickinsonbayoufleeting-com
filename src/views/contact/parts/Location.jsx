import { useEffect, useRef, useState } from "react";
import { FACILITIES } from "../../../constants/facilities/FacilityConstants";
import { AERIAL_CREDIT } from "../../../constants/facilities/AerialConstants";
import {
  buildEmbedSrc,
  buildMapsHref,
} from "../../../constants/contact/PhoneNumberConstants";
import { openInquiry } from "../../../services/inquiries/InquiryOpenService";
import Button from "../../../components/ui/Button";
import { MapPinIcon } from "../../../components/ui/MapPinIcon";
import { Container } from "../../../components/ui/Container";
import { Section } from "../../../components/ui/Section";
import { SectionHead } from "../../../components/ui/SectionHead";

const AERIALS = {
  dickinson: {
    src: "/images/contact-dickinson",
    width: 1300,
    height: 650,
    alt: "Aerial of Dickinson Bayou where it opens to the bay: barges in a slip, workboats along the bank and a barge at anchor.",
    place: "Dickinson Bayou",
  },
  freeport: {
    src: "/images/contact-freeport",
    width: 1240,
    height: 620,
    alt: "Aerial of the Gulf Intracoastal Waterway at Freeport: docks and slips along the north bank and marsh across the water.",
    place: "Gulf Intracoastal Waterway",
  },
};

const DETAILS = [
  { label: "Address", read: (facility) => facility.address },
  // Keeps each dot at the end of a line, never at the start of the next.
  {
    label: "Waters",
    read: (facility) => facility.region.replaceAll(" ·", "\u00a0·"),
  },
  { label: "Yard", read: (facility) => facility.acreage },
];

const MAP_PROBE_MS = 8000;

const MAP_GRADE = "[filter:grayscale(0.85)_brightness(0.96)_contrast(1.05)]";

// Map iframes are heavy, and the browser holds back painting one that is off
// screen, so each waits until its own yard is in view and then stays mounted.
function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setSeen(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen, ref]);
  return seen;
}

// An iframe reports "load" for the browser's own error page too, so the map
// service is asked first and the frame is only mounted once it answers. Google
// answers a HEAD request here with a 404, so this is a GET.
function useReachable(src, enabled) {
  const [reachable, setReachable] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), MAP_PROBE_MS);
    fetch(src, { mode: "no-cors", signal: controller.signal })
      .then(() => setReachable(true))
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [src, enabled]);
  return reachable;
}

// The aerial is the resting state and stays for good if the map never comes.
// The map fades in 2.5 seconds after its frame loads: on a slow line its tiles
// are still blank until then.
function YardMap({ facility }) {
  const box = useRef(null);
  const src = buildEmbedSrc(facility.address);
  const reachable = useReachable(src, useSeen(box));
  const [loaded, setLoaded] = useState(false);
  const aerial = AERIALS[facility.id];

  return (
    <div
      ref={box}
      className="relative h-[260px] overflow-hidden bg-bg-deep md:h-[340px]"
    >
      <img
        src={`${aerial.src}-720.webp`}
        srcSet={`${aerial.src}-720.webp 720w, ${aerial.src}-${aerial.width}.webp ${aerial.width}w`}
        sizes="(min-width: 900px) 62vw, 100vw"
        alt={aerial.alt}
        width={aerial.width}
        height={aerial.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <p className="absolute bottom-0 right-0 m-0 flex gap-3 bg-surface px-2 text-caption text-secondary">
        <span>{aerial.place}</span>
        <span>{AERIAL_CREDIT}</span>
      </p>
      {reachable ? (
        <iframe
          title={`Map of Dickinson Bayou Fleeting ${facility.name}, ${facility.address}`}
          allowFullScreen
          src={src}
          onLoad={() => setLoaded(true)}
          data-loaded={loaded}
          tabIndex={loaded ? undefined : -1}
          className={`pointer-events-none absolute inset-0 z-raised block h-full w-full border-0 bg-bg-deep opacity-0 transition-opacity duration-settle ease-settle data-[loaded=true]:pointer-events-auto data-[loaded=true]:opacity-100 data-[loaded=true]:delay-[2500ms] ${MAP_GRADE}`}
        />
      ) : null}
    </div>
  );
}

function Yard({ facility }) {
  return (
    <article
      id={facility.id}
      aria-label={facility.name}
      className="grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-5 border-t border-primary pt-5 md:grid-cols-12"
    >
      <div className="flex flex-col gap-4 md:col-span-4 md:pr-5">
        <h3 className="m-0 text-h3 text-primary">{facility.name}</h3>
        <dl className="m-0 border-t border-border">
          {DETAILS.map((detail) => (
            <div
              key={detail.label}
              className="grid grid-cols-[64px_minmax(0,1fr)] items-baseline gap-x-3 border-b border-border py-3"
            >
              <dt className="text-small text-faint">{detail.label}</dt>
              <dd className="m-0 text-base text-primary">
                {detail.read(facility)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-2 gap-3 md:mt-auto md:grid-cols-[minmax(0,1fr)] xl:grid-cols-2">
          <Button
            size="sm"
            href={buildMapsHref(facility.address)}
            target="_blank"
            rel="noreferrer"
          >
            <MapPinIcon size={18} className="flex-none" />
            Open in Maps
          </Button>
          <Button
            size="sm"
            href="#contact"
            onClick={(event) => openInquiry(event, facility.shortName)}
          >
            Get Lease Terms
          </Button>
        </div>
      </div>

      <div className="md:col-span-8">
        <YardMap facility={facility} />
      </div>
    </article>
  );
}

function Location() {
  return (
    <Section id="location" aria-label="Facilities">
      <Container className="flex flex-col gap-8 md:gap-9">
        <SectionHead
          title="Find either yard."
          subtitle="Dickinson sits on Galveston Bay. Freeport sits on the Gulf Intracoastal Waterway, south of Houston. The same crew runs both."
        />
        {FACILITIES.map((facility) => (
          <Yard key={facility.id} facility={facility} />
        ))}
      </Container>
    </Section>
  );
}

export default Location;
