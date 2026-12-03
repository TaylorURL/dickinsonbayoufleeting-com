import { Eyebrow } from "./Eyebrow";

// The lede's top padding lines up the baselines, not the boxes.
export function SectionHead({
  eyebrow,
  eyebrowTone = "strong",
  title,
  subtitle,
  as: Tag = "h2",
  className = "",
  children,
}) {
  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)] gap-x-grid-gutter gap-y-4 md:grid-cols-12 ${className}`.trim()}
    >
      <div className="flex min-w-0 flex-col items-start gap-5 md:col-span-7">
        {eyebrow ? <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow> : null}
        <Tag className="m-0 min-w-0 text-h2-mobile text-primary md:text-h2">
          {title}
        </Tag>
      </div>
      {subtitle ? (
        <p className="m-0 self-start font-body text-lead-mobile normal-case text-secondary md:col-span-5 md:pt-2 md:text-lead">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
