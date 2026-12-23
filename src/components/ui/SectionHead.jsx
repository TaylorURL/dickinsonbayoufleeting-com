export function SectionHead({ title, subtitle }) {
  return (
    <div className="flex max-w-head flex-col gap-3">
      <h2 className="m-0 text-h2-mobile text-primary md:text-h2">{title}</h2>
      {subtitle ? (
        <p className="m-0 max-w-prose text-lead-mobile text-secondary md:text-lead">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
