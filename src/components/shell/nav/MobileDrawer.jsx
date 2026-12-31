import { useEffect } from "react";
import { NAV_LINKS } from "../../../constants/navigation/NavLinkConstants";
import { PHONE_NUMBER } from "../../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../../utils/contact/ContactLinkUtility";
import { Link } from "../../routes/Link";
import { normalisePath } from "../../../utils/routes/RouteUtility";
import Button from "../../ui/Button";
import { PhoneIcon } from "../../ui/PhoneIcon";
import { SearchIcon } from "../../ui/SearchIcon";
import { useDialog } from "../../../hooks/ui/useDialog";

// Long enough for the change from hidden to visible to apply.
const OPEN_SETTLE_MS = 40;

const DRAWER =
  "invisible fixed inset-0 z-drawer block overflow-y-auto overscroll-contain bg-bg pt-nav opacity-0 outline-none transition-[opacity,visibility] delay-[0ms,150ms] duration-quick ease-settle data-[open=true]:visible data-[open=true]:opacity-100 data-[open=true]:delay-0 motion-reduce:transition-none md:hidden";

function MobileDrawer({ open, activePath, onClose, onSearch, onInquiry }) {
  const drawerRef = useDialog({ open, onEscape: onClose, lockScroll: true });

  // Focus goes to the panel, not its first link. It waits because a panel still
  // hidden by visibility can't take focus.
  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => drawerRef.current?.focus(), OPEN_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [open, drawerRef]);

  return (
    <div
      ref={drawerRef}
      id="nav-mobile-drawer"
      tabIndex={-1}
      data-open={open}
      data-surface="light"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className={DRAWER}
    >
      <div className="flex flex-col gap-5 px-gutter pb-11 pt-4">
        <div className="grid grid-cols-2 gap-3">
          <Button variant="primary" href="/contact" onClick={onInquiry}>
            Request Quote
          </Button>
          <Button href={telHref()} aria-label={`Call ${PHONE_NUMBER}`}>
            <PhoneIcon className="flex-none" />
            {PHONE_NUMBER}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch?.();
          }}
          className="flex min-h-control-lg w-full items-center gap-3 rounded-sm border border-field-border bg-field-surface px-4 text-left text-base text-faint"
        >
          <SearchIcon size={18} className="flex-none" />
          Search This Site
        </button>

        <ul className="m-0 flex list-none flex-col p-0">
          {NAV_LINKS.map((l) => (
            <li key={l.to} className="border-t border-border-strong py-2">
              <Link
                to={l.to}
                onClick={onClose}
                aria-current={
                  activePath === normalisePath(l.to) ? "page" : undefined
                }
                className="flex min-h-control-md items-center rounded-sm font-condensed text-h4 text-primary no-underline"
              >
                {l.label}
              </Link>
              {l.groups ? (
                <ul className="m-0 flex list-none flex-col p-0 pb-1">
                  {l.groups.flatMap((group) =>
                    group.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className="flex min-h-control-md items-center rounded-sm text-base text-secondary no-underline"
                        >
                          {item.label}
                        </Link>
                      </li>
                    )),
                  )}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default MobileDrawer;
