import { useEffect, useState } from "react";
import { FACILITIES } from "../../../constants/facilities/FacilityConstants";
import { HOURS_SHORT } from "../../../constants/hours/HoursConstants";
import {
  PHONE_NUMBER,
  telHref,
} from "../../../constants/contact/PhoneNumberConstants";
import { shortcutLabel } from "../../../hooks/search/useSearchShortcut";
import { Link } from "../../routes/Link";
import { PhoneIcon } from "../../ui/PhoneIcon";
import { SearchIcon } from "../../ui/SearchIcon";
import { CHROME_ROW } from "../../../constants/navigation/NavChromeConstants";

// Past the first scroll the header moves up by the strip's height. That is a
// transform, not a height change, because animating height reflows the page.
const UTILITY_STRIP = [
  "hidden h-strip items-center border-b border-border bg-bg-deep md:flex",
  "transition-[background-color,border-color] duration-settle ease-settle",
].join(" ");

const STRIP_ITEM = "font-mono text-code whitespace-nowrap text-muted";

const STRIP_LINK =
  "inline-flex items-center gap-2 whitespace-nowrap rounded-sm no-underline transition-colors duration-quick ease-settle hover:text-primary focus-visible:text-primary focus-visible:shadow-focus focus-visible:outline-none";

function UtilityStrip({ onSearch }) {
  // Set after mount, so the prerendered markup and the first client render match.
  const [shortcut, setShortcut] = useState("Ctrl K");
  useEffect(() => setShortcut(shortcutLabel()), []);

  return (
    <div
      data-utility-bar
      aria-label="Contact and hours"
      className={UTILITY_STRIP}
    >
      <div className={`${CHROME_ROW} justify-between gap-6`}>
        <ul className="m-0 flex list-none items-center gap-6 p-0">
          {FACILITIES.map((facility) => (
            <li key={facility.id} className="flex gap-0">
              <Link
                to={`/contact#${facility.id}`}
                className={`${STRIP_LINK} font-mono text-code text-secondary`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-rule flex-none bg-border-strong"
                />
                {facility.shortName}
                <span className="text-muted">{facility.waterway}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          <p className={`${STRIP_ITEM} m-0 hidden lg:block`}>{HOURS_SHORT}</p>
          <a
            href={telHref()}
            aria-label={`Call ${PHONE_NUMBER}`}
            className={`${STRIP_LINK} font-mono text-data text-secondary`}
          >
            <PhoneIcon size={14} className="flex-none" />
            <span className="tabular-nums">{PHONE_NUMBER}</span>
          </a>
          <button
            type="button"
            onClick={onSearch}
            aria-label="Search this site"
            aria-keyshortcuts="Meta+K Control+K"
            className={`${STRIP_LINK} border-0 bg-transparent p-0 font-body text-micro text-secondary`}
          >
            <SearchIcon size={14} className="flex-none" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden whitespace-nowrap rounded-xs border border-border px-2 py-px text-center font-mono text-code tabular-nums text-muted lg:inline-block">
              {shortcut}
            </kbd>
          </button>
        </div>
      </div>
    </div>
  );
}

export default UtilityStrip;
