import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../../constants/navigation/NavLinkConstants";
import { openInquiry } from "../../services/inquiries/InquiryOpenService";
import { useRouter } from "../../hooks/routes/useRouter";
import { normalisePath } from "../../utils/routes/RouteUtility";
import { Link } from "../routes/Link";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import Button from "../ui/Button";
import { ChevronDownIcon } from "../ui/ChevronDownIcon";
import { CloseIcon } from "../ui/CloseIcon";
import Logo from "../ui/Logo";
import { MenuIcon } from "../ui/MenuIcon";
import { PhoneIcon } from "../ui/PhoneIcon";
import { SearchIcon } from "../ui/SearchIcon";
import MobileDrawer from "./nav/MobileDrawer";
import NavMenuPanel from "./nav/NavMenuPanel";
import { CHROME_ROW } from "../../constants/navigation/NavChromeConstants";

// The links fill the bar, so an outer focus ring would be cut off by the window.
const LINK =
  "relative inline-flex h-nav select-none items-center gap-1 border-0 bg-transparent -mx-1 px-1 py-0 font-body text-small-strong text-primary no-underline focus-visible:shadow-[inset_0_0_0_2px_var(--color-highlight-ring)]";

// Sits on the bar's own bottom rule.
const LINK_RULE =
  "after:absolute after:inset-x-1 after:-bottom-px after:h-[3px] after:origin-left after:scale-x-0 after:bg-highlight after:transition-transform after:duration-quick after:ease-settle after:content-[''] hover:after:scale-x-100 motion-reduce:after:transition-none";

const ICON_BUTTON =
  "inline-flex h-control-md w-control-md items-center justify-center rounded-sm border-0 bg-transparent p-0 text-primary";

// The logo's drawn width: 30px tall on a phone, 40px above 900px.
const NAV_LOGO_SIZES = "(max-width: 899px) 98px, 130px";

function NavBar({ onSearch }) {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  // The panel the pointer opened and no click has claimed, so the click that
  // follows a hover doesn't shut it.
  const hovered = useRef(null);
  const { path } = useRouter();
  const activePath = normalisePath(path);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [path]);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onAway = (e) => {
      if (!e.target.closest?.("[data-nav]")) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onAway);
    document.addEventListener("focusin", onAway);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onAway);
      document.removeEventListener("focusin", onAway);
    };
  }, [openMenu]);

  const closeMenu = () => setOpen(false);

  const hoverMenu = (label) => {
    if (openMenu !== label) hovered.current = label;
    setOpenMenu(label);
  };

  const clickMenu = (label) => {
    const keep = openMenu !== label || hovered.current === label;
    hovered.current = null;
    setOpenMenu(keep ? label : null);
  };

  const requestInquiry = (e) => {
    closeMenu();
    openInquiry(e);
  };

  return (
    <>
      <header
        data-nav
        data-surface="light"
        className="fixed inset-x-0 top-0 z-nav border-b border-border-strong font-body text-primary"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <nav
          aria-label="Primary"
          className={`${CHROME_ROW} h-nav justify-between gap-5`}
        >
          <Link
            to="/"
            aria-label="Dickinson Bayou Fleeting, Home"
            onClick={closeMenu}
            className="inline-flex h-control-md flex-none items-center rounded-sm no-underline"
          >
            <Logo
              tone="Black"
              sizes={NAV_LOGO_SIZES}
              priority
              className="block h-nav-logo"
            />
          </Link>

          <ul className="m-0 mr-auto hidden list-none items-center gap-5 p-0 md:flex lg:ml-7 lg:gap-6">
            {NAV_LINKS.map((l) => {
              const isActive = activePath === normalisePath(l.to);
              const isOpen = openMenu === l.label;
              if (!l.groups) {
                return (
                  <li key={l.to} onMouseEnter={() => setOpenMenu(null)}>
                    <Link
                      to={l.to}
                      aria-current={isActive ? "page" : undefined}
                      className={`${LINK} ${LINK_RULE} ${isActive ? "after:scale-x-100" : ""}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={l.to} onMouseEnter={() => hoverMenu(l.label)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`nav-menu-${l.label.toLowerCase()}`}
                    onClick={() => clickMenu(l.label)}
                    className={`${LINK} ${LINK_RULE} ${
                      isActive || isOpen ? "after:scale-x-100" : ""
                    }`}
                  >
                    {l.label}
                    <ChevronDownIcon
                      className={`transition-transform duration-quick ease-settle motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1 md:gap-2 lg:gap-4">
            <button
              type="button"
              onClick={onSearch}
              aria-label="Search this site"
              aria-keyshortcuts="Meta+K Control+K"
              className={`${ICON_BUTTON} hidden md:inline-flex`}
            >
              <SearchIcon size={20} />
            </button>

            {/* On phones the number sits on the bar as an icon, so callers don't
                have to open the drawer. */}
            <a
              href={telHref()}
              aria-label={`Call ${PHONE_NUMBER}`}
              className={`${ICON_BUTTON} md:w-auto md:gap-2 md:whitespace-nowrap md:text-small-strong md:tabular-nums md:no-underline`}
            >
              <PhoneIcon size={20} className="flex-none md:h-4 md:w-4" />
              <span className="hidden md:inline">{PHONE_NUMBER}</span>
            </a>

            <Button
              variant="primary"
              size="sm"
              href="/contact"
              onClick={requestInquiry}
              className="hidden md:inline-flex"
            >
              Request Quote
            </Button>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="nav-mobile-drawer"
              aria-label={open ? "Close Menu" : "Open Menu"}
              onClick={() => setOpen((o) => !o)}
              className={`${ICON_BUTTON} -mr-2 md:hidden`}
            >
              {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </nav>

        {NAV_LINKS.filter((l) => l.groups).map((l) => (
          <NavMenuPanel key={l.label} link={l} open={openMenu === l.label} />
        ))}
      </header>

      <MobileDrawer
        open={open}
        activePath={activePath}
        onClose={closeMenu}
        onSearch={onSearch}
        onInquiry={requestInquiry}
      />
    </>
  );
}

export default NavBar;
