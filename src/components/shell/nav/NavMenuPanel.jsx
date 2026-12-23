import { Link } from "../../routes/Link";
import { ArrowRightIcon } from "../../ui/ArrowRightIcon";
import {
  CHROME_ROW,
  PANEL_HEADING,
} from "../../../constants/navigation/NavChromeConstants";

// Always laid out and switched by opacity and visibility, so opening it doesn't
// relayout the page.
const MENU_PANEL = [
  "invisible absolute inset-x-0 top-full hidden opacity-0",
  "border-b border-border-strong bg-surface shadow-lg",
  "transition-[opacity,visibility] delay-[0ms,150ms] duration-quick ease-settle",
  "data-[open=true]:visible data-[open=true]:opacity-100 data-[open=true]:delay-0",
  "motion-reduce:transition-none md:block",
].join(" ");

// A closed panel stays in the document, so its links leave the tab order.
function NavMenuPanel({ link, open }) {
  const stop = open ? undefined : -1;
  // One long group splits them all, so the two halves match.
  const split = link.groups.some((group) => group.items.length > 3);
  return (
    <div
      id={`nav-menu-${link.label.toLowerCase()}`}
      data-open={open}
      data-surface="light"
      className={MENU_PANEL}
    >
      <div className={`${CHROME_ROW} flex-col items-stretch gap-6 py-6`}>
        <div className="grid grid-cols-2 gap-x-9">
          {link.groups.map((group) => (
            <section key={group.heading} className="flex flex-col gap-3">
              <p className={PANEL_HEADING}>{group.heading}</p>
              <ul
                className={`m-0 grid list-none gap-x-5 border-t border-border-strong p-0 pt-2 ${
                  split ? "grid-cols-2" : ""
                }`}
              >
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      tabIndex={stop}
                      className="group flex flex-col rounded-sm py-2 no-underline"
                    >
                      <span className="text-base font-semibold text-primary decoration-1 underline-offset-4 group-hover:underline">
                        {item.label}
                      </span>
                      <span className="text-small text-faint [overflow-wrap:anywhere]">
                        {item.hint}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <Link
          to={link.footTo}
          tabIndex={stop}
          className="inline-flex min-h-control-md items-center gap-2 self-start rounded-sm text-small-strong text-primary no-underline"
        >
          {link.footLabel}
          <ArrowRightIcon />
        </Link>
      </div>
    </div>
  );
}

export default NavMenuPanel;
