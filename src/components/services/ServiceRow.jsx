// Used for both the short and the detailed service lists. On phones the columns
// stack; md:contents removes the wrappers at the breakpoint, so nothing renders twice.
const ROW =
  "flex flex-col gap-2 py-5 md:flex-row md:items-start md:gap-6 md:py-6";

const TOP_LINE = "flex items-center justify-between gap-4 md:contents";

function ServiceRow({ service, detailed = false, className = "" }) {
  return (
    <li
      id={service.id}
      className={`scroll-mt-anchor border-b border-border ${className}`.trim()}
    >
      <div className={ROW}>
        <div className={TOP_LINE}>
          <span
            className={`font-mono text-code uppercase md:w-[56px] md:flex-none ${
              detailed ? "text-faint" : "text-muted"
            }`}
          >
            {service.code}
          </span>
          <span
            className={`font-body text-micro text-muted ${
              detailed
                ? "md:order-last md:w-[120px] md:flex-none md:text-right"
                : "md:hidden"
            }`}
          >
            {service.meta}
          </span>
        </div>

        <div
          className={`flex min-w-0 flex-col gap-2 ${
            detailed ? "md:contents" : "md:min-w-0 md:flex-1"
          }`}
        >
          <h3
            className={`m-0 text-h4 text-primary ${
              detailed ? "md:w-[240px] md:flex-none md:text-h5" : "md:text-h3"
            }`}
          >
            {service.name}
          </h3>
          <p
            className={`m-0 text-small ${
              detailed
                ? "text-secondary md:w-[300px] md:flex-none"
                : "text-faint md:max-w-[560px]"
            }`}
          >
            {service.summary}
          </p>
          {detailed ? (
            <p className="m-0 text-small text-faint md:min-w-0 md:flex-1">
              {service.detail}
            </p>
          ) : null}
        </div>
      </div>
    </li>
  );
}

export default ServiceRow;
