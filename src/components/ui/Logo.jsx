import { useCallback, useState } from "react";

// WebP first, with PNG for browsers that can't read it. `sizes` is per call
// site, because the box size is.
const WEBP_SRCSET = (tone) =>
  `/images/DBF-Logo-${tone}-120.webp 120w, ` +
  `/images/DBF-Logo-${tone}-240.webp 240w, ` +
  `/images/DBF-Logo-${tone}-320.webp 320w, ` +
  `/images/DBF-Logo-${tone}.webp 476w`;

const PNG_SRCSET = (tone) =>
  `/images/DBF-Logo-${tone}-120.png 120w, ` +
  `/images/DBF-Logo-${tone}-240.png 240w, ` +
  `/images/DBF-Logo-${tone}.png 476w`;

// The artwork trimmed to its bounds, so the given height is the drawn height.
const INTRINSIC = { width: 476, height: 146 };

function Logo({ tone = "White", sizes, priority = false, className = "" }) {
  // The fill stands in until the image draws, then goes; the artwork is
  // transparent, so a fill left behind would show as a block. A failed load keeps it.
  const [drawn, setDrawn] = useState(false);
  const settle = useCallback(() => setDrawn(true), []);

  // A cached file can finish before onLoad is attached. A failed one is also
  // complete, so naturalWidth tells them apart.
  const check = useCallback((node) => {
    if (node?.complete && node.naturalWidth > 0) setDrawn(true);
  }, []);

  const fill = drawn ? "" : "bg-layer-2";
  // The footer mark is off the first screen, so it loads at low priority.
  const loading = priority
    ? { fetchPriority: "high" }
    : { fetchPriority: "low", decoding: "async" };

  // display: contents, so the img stays the element the parent lays out.
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={WEBP_SRCSET(tone)} sizes={sizes} />
      <img
        ref={check}
        src={`/images/DBF-Logo-${tone}.png`}
        srcSet={PNG_SRCSET(tone)}
        sizes={sizes}
        alt="Dickinson Bayou Fleeting"
        width={INTRINSIC.width}
        height={INTRINSIC.height}
        onLoad={settle}
        {...loading}
        className={`w-auto object-contain ${fill} ${className}`.trim()}
      />
    </picture>
  );
}

export default Logo;
