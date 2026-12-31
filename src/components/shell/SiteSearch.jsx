import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  SEARCH_DEFAULTS,
  searchSite,
} from "../../utils/search/SearchIndexUtility";
import { useRouter } from "../../hooks/routes/useRouter";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import { ArrowRightIcon } from "../ui/ArrowRightIcon";
import Button from "../ui/Button";
import { CloseIcon } from "../ui/CloseIcon";
import { PhoneIcon } from "../ui/PhoneIcon";
import { SearchIcon } from "../ui/SearchIcon";
import { Dialog } from "../ui/Dialog";

// Bold text, not <mark>: <mark> brings a yellow ground the palette doesn't have.
function Marked({ text, query }) {
  const needle = query.trim();
  if (!needle) return text;
  const at = text.toLowerCase().indexOf(needle.toLowerCase());
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="font-bold text-primary group-data-[active=true]:text-on-highlight">
        {text.slice(at, at + needle.length)}
      </span>
      {text.slice(at + needle.length)}
    </>
  );
}

function SiteSearch({ open, onClose }) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const labelId = useId();
  const listId = useId();

  const results = useMemo(
    () => (query.trim() ? searchSite(query) : SEARCH_DEFAULTS),
    [query],
  );

  const go = useCallback(
    (entry) => {
      if (!entry) return;
      onClose();
      if (entry.href) {
        window.location.href = entry.href;
        return;
      }
      navigate(entry.to);
    },
    [navigate, onClose],
  );

  // Escape, the Tab trap, the scroll lock and returning focus belong to Dialog.
  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setCursor(0);
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!results.length) return;
        const step = event.key === "ArrowDown" ? 1 : -1;
        setCursor((c) => (c + step + results.length) % results.length);
        return;
      }
      // Enter on the close button or a row belongs to that control.
      if (event.key === "Enter" && event.target === inputRef.current) {
        event.preventDefault();
        go(results[cursor]);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, results, cursor, go]);

  return (
    <Dialog
      open={open}
      onEscape={onClose}
      lockScroll
      labelledBy={labelId}
      onGroundMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="items-start justify-center bg-overlay-scrim px-4 pb-8 pt-[10dvh]"
      panelClassName="flex max-h-full w-full max-w-palette animate-rise flex-col overflow-hidden rounded-sm bg-surface shadow-raise outline outline-1 -outline-offset-1 outline-border-strong motion-reduce:animate-none"
      data-surface="light"
    >
      <h2 id={labelId} className="sr-only">
        Search this site
      </h2>

      <div className="flex h-control-lg shrink-0 items-center gap-3 border-b border-border bg-field-surface pl-4 pr-1">
        <SearchIcon size={18} className="flex-none text-faint" />
        {/* 16px or larger: below that, phones zoom the page to the field and
              stay zoomed after the dialog closes. */}
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-label="Search this site"
          placeholder="A yard, a rate, a service, a question"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 font-body text-base text-primary outline-none placeholder:text-faint"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Search"
          className="inline-flex h-control-md w-control-md flex-none items-center justify-center rounded-sm text-faint transition-colors duration-quick ease-settle hover:text-primary focus-visible:shadow-focus focus-visible:outline-none"
        >
          <CloseIcon size={20} />
        </button>
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-start gap-4 p-5">
          <div role="status" className="flex flex-col gap-1">
            <p className="m-0 font-condensed text-h4 text-primary">
              Nothing matches that.
            </p>
            <p className="m-0 text-base text-secondary">
              The line answers anything the site would have told you.
            </p>
          </div>
          <Button href={telHref()}>
            <PhoneIcon className="flex-none" />
            Call {PHONE_NUMBER}
          </Button>
        </div>
      ) : (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Search results"
          className="flex min-h-0 flex-col overflow-y-auto overscroll-contain p-2"
        >
          {results.map((entry, index) => (
            // Pointer and arrow keys move the same highlight, so Enter always
            // opens the row that looks selected.
            <button
              key={entry.id}
              type="button"
              role="option"
              aria-selected={index === cursor}
              data-active={index === cursor}
              onMouseMove={() => setCursor(index)}
              onClick={() => go(entry)}
              className="group flex min-h-control-md w-full items-center gap-3 rounded-sm bg-transparent px-3 py-2 text-left transition-colors duration-quick ease-settle focus-visible:shadow-focus focus-visible:outline-none data-[active=false]:hover:bg-layer-2 data-[active=true]:bg-highlight"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="line-clamp-2 text-base font-semibold leading-snug text-primary group-data-[active=true]:text-on-highlight">
                  <Marked text={entry.label} query={query} />
                </span>
                <span className="line-clamp-2 text-small text-faint sm:line-clamp-1 group-data-[active=true]:text-on-highlight group-data-[active=true]:opacity-80">
                  {entry.hint}
                </span>
              </span>
              <ArrowRightIcon
                size={16}
                className="shrink-0 text-on-highlight opacity-0 transition-opacity duration-quick group-data-[active=true]:opacity-100"
              />
            </button>
          ))}
        </div>
      )}
    </Dialog>
  );
}

export default SiteSearch;
