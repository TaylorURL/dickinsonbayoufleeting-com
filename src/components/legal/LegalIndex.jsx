import { useEffect, useState } from "react";

// Starts below the page header, so a section just jumped to counts as the one
// being read and the end of the section above it does not.
const READING_ZONE = "-120px 0px -50% 0px";

function useSectionInView(sections) {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const inView = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) inView.add(target.id);
          else inView.delete(target.id);
        });
        setCurrent(sections.find(({ id }) => inView.has(id))?.id ?? null);
      },
      { rootMargin: READING_ZONE },
    );
    sections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [sections]);

  return current;
}

function LegalIndex({ sections }) {
  const current = useSectionInView(sections);

  return (
    <nav aria-label="Sections">
      <ul className="m-0 grid list-none grid-cols-2 gap-x-5 border-t border-border-strong p-0 md:grid-cols-1">
        {sections.map(({ id, heading }) => (
          <li key={id} className="border-b border-border">
            <a
              href={`#${id}`}
              aria-current={id === current ? "true" : undefined}
              className="flex min-h-control-md items-center rounded-sm py-2 text-small text-secondary no-underline underline-offset-4 hover:underline md:text-base md:aria-[current=true]:font-semibold md:aria-[current=true]:text-primary"
            >
              {heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default LegalIndex;
