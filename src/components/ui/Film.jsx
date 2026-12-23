import { useEffect, useRef, useState } from "react";

// Decorative footage, so it is hidden from screen readers. The still is a frame
// of the clip, so nothing jumps when the film starts.
const POSTER = "/video/hero-poster";
const INTRINSIC = { width: 1920, height: 1080 };

const WIDE_DEVICE_PX = 1000;

// Reduced motion or save-data means no video download; the still is the same picture.
function holdsTheStill() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return true;
  return Boolean(navigator.connection && navigator.connection.saveData);
}

// Device pixels, not CSS pixels. Read once: a video element doesn't pick again
// on resize.
function clipForDevice() {
  const devicePx = window.innerWidth * (window.devicePixelRatio || 1);
  return devicePx >= WIDE_DEVICE_PX
    ? "/video/hero-1080.mp4"
    : "/video/hero-720.mp4";
}

// The clip is megabytes, so it is fetched only once the band is on screen.
function Film({ className = "" }) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [clip, setClip] = useState(null);

  useEffect(() => {
    if (holdsTheStill() || !("IntersectionObserver" in window))
      return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setClip(clipForDevice());
      observer.disconnect();
    });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  // Source selection already ran at mount with no sources, so load() makes the
  // element pick again.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !clip) return;
    video.load();
    const started = video.play();
    if (started && typeof started.catch === "function") started.catch(() => {});
  }, [clip]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`overflow-hidden ${className}`.trim()}
    >
      <picture>
        <source
          type="image/webp"
          srcSet={`${POSTER}-960.webp 960w, ${POSTER}.webp 1920w`}
          sizes="100vw"
        />
        <img
          src={`${POSTER}.jpg`}
          alt=""
          width={INTRINSIC.width}
          height={INTRINSIC.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
        />
      </picture>
      {clip ? (
        <video
          ref={videoRef}
          className="absolute inset-0 block h-full w-full animate-film-in object-cover object-[50%_70%]"
          width={INTRINSIC.width}
          height={INTRINSIC.height}
          loop
          muted
          playsInline
          preload="none"
        >
          <source src={clip} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}

export default Film;
