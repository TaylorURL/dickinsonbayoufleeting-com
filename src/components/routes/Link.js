import { useRouter } from "../../hooks/routes/useRouter";

// Modifier keys and middle clicks are left to the browser, so "open in new tab"
// still works.
export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  const handle = (e) => {
    if (typeof onClick === "function") onClick(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.button !== 0 && e.button !== undefined) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
