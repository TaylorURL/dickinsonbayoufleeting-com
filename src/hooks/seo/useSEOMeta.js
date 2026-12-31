import { useEffect } from "react";

// The static head's default; restored after a route like the 404 sets noindex.
const DEFAULT_ROBOTS = "index,follow,max-image-preview:large,max-snippet:-1";

function upsertMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content == null) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

// Moving between routes keeps the document that was opened, so each view rewrites
// its head.
export function useSEOMeta(meta) {
  useEffect(() => {
    const { title, description, canonical, robots } = meta;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots || DEFAULT_ROBOTS);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (canonical) {
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonical);
    } else if (link) {
      link.remove();
    }
  }, [meta]);
}
