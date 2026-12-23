import { PlusIcon } from "./PlusIcon";

// A native details element, so it opens without script. Rows that share a
// `name` open one at a time.
export function Disclosure({ summary, children, className = "", ...rest }) {
  return (
    <details
      className={`group/row border-b border-border-strong ${className}`.trim()}
      {...rest}
    >
      <summary className="flex min-h-control-md list-none items-start justify-between gap-5 rounded-sm py-4 [&::-webkit-details-marker]:hidden">
        {summary}
        <PlusIcon
          size={20}
          className="mt-1 flex-none text-faint transition-transform duration-quick ease-settle group-open/row:rotate-45 motion-reduce:transition-none"
        />
      </summary>
      {children}
    </details>
  );
}
