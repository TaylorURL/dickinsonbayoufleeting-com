export function Section({ className = "", children, ...rest }) {
  return (
    <section
      data-surface="light"
      className={`relative py-band ${className}`.trim()}
      {...rest}
    >
      {children}
    </section>
  );
}
