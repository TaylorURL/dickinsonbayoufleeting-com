import { useEffect, useRef, useState } from "react";

// Decorative footage, so it is hidden from screen readers.

// A <picture> poster rather than the poster attribute, so it can be WebP with a
// JPEG fallback. It is a frame of the clip, so nothing jumps when the film starts.
export const HERO_FILM = {
  poster: "/video/hero-poster",
  grade: "film-grade",
  // Widest first: the first entry the device is wide enough for wins.
  sources: [
    { from: 1000, src: "/video/hero-1080.mp4" },
    { from: 0, src: "/video/hero-720.mp4" },
  ],
};

// The 2160 encode is 24 MB, so only screens over 3000 device pixels get it.
export const PLATE_FILM = {
  poster: "/video/plate-poster",
  // Shot in daylight, so this grade darkens it to match the dusk hero clip.
  grade: "film-grade-day",
  sources: [
    { from: 3000, src: "/video/plate-2160.mp4" },
    { from: 1000, src: "/video/plate-1080.mp4" },
    { from: 0, src: "/video/plate-720.mp4" },
  ],
};

// The masters are 16:9. A wrong ratio here shifts the layout when metadata loads.
const INTRINSIC = { width: 1920, height: 1080 };

// Even a metadata preload pulls much of the file, so wait for idle. The timeout
// covers browsers without requestIdleCallback.
function whenIdle(run) {
  const idle = window.requestIdleCallback;
  if (typeof idle === "function") return idle(run, { timeout: 2000 });
  return window.setTimeout(run, 200);
}

// Reduced motion or save-data means no video download; the poster is the same picture.
function holdsThePoster() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return true;
  return Boolean(navigator.connection && navigator.connection.saveData);
}

// Picks by device pixels, not CSS pixels. Read once: a video element doesn't
// pick again on resize.
function pick(sources) {
  const devicePx = window.innerWidth * (window.devicePixelRatio || 1);
  const match = sources.find((source) => devicePx >= source.from);
  return (match || sources[sources.length - 1]).src;
}

// The video ships with no source. One is added after load, once the page is
// idle, so the heaviest file doesn't slow the first screen.
function Film({ film, className = "" }) {
  const videoRef = useRef(null);
  const [armed, setArmed] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const arm = () => {
      if (cancelled || holdsThePoster()) return;
      setArmed(pick(film.sources));
    };
    const queue = () => whenIdle(arm);

    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", queue);
    };
  }, [film]);

  // Source selection already ran at mount with no sources, so load() makes the
  // element pick again.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !armed) return undefined;
    video.load();

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (query.matches) {
        video.pause();
        return;
      }
      const started = video.play();
      if (started && typeof started.catch === "function")
        started.catch(() => {});
    };

    settle();
    query.addEventListener("change", settle);
    return () => query.removeEventListener("change", settle);
  }, [armed]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`.trim()}>
      <picture>
        <source srcSet={`${film.poster}.webp`} type="image/webp" />
        <img
          src={`${film.poster}.jpg`}
          alt=""
          aria-hidden="true"
          width={INTRINSIC.width}
          height={INTRINSIC.height}
          fetchPriority="high"
          decoding="async"
          className={`${film.grade} absolute inset-0 h-full w-full object-cover`}
        />
      </picture>
      <video
        ref={videoRef}
        aria-hidden="true"
        className={`${film.grade} absolute inset-0 block h-full w-full animate-film-in object-cover`}
        width={INTRINSIC.width}
        height={INTRINSIC.height}
        loop
        muted
        playsInline
        preload="none"
      >
        {armed ? <source src={armed} type="video/mp4" /> : null}
      </video>
    </div>
  );
}

export default Film;
