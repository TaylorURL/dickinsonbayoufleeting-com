export function Eyebrow({
  as: Tag = "p",
  tone = "strong",
  className = "",
  children,
  ...rest
}) {
  const quiet = tone === "quiet";
  return (
    <Tag
      {...rest}
      className={`m-0 inline-flex items-center gap-3 font-mono text-eyebrow ${
        quiet ? "text-faint" : "text-primary"
      } ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-rule-eyebrow flex-none ${
          quiet ? "bg-border-strong" : "bg-highlight"
        }`}
      />
      {children}
    </Tag>
  );
}
