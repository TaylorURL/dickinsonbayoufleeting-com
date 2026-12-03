import { useReveal } from "../../hooks/effects/useReveal";

// Six delay steps; children after the sixth share the last, so long lists
// don't trail off.
const DELAY = [
  "delay-1",
  "delay-2",
  "delay-3",
  "delay-4",
  "delay-5",
  "delay-6",
];

const MOTION =
  "transition-[opacity,transform] duration-reveal ease-reveal motion-reduce:transition-none";

const SETTLED = "translate-y-0 opacity-100";
// 16px: the smallest rise that still reads as arriving.
const HELD =
  "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100";

// Plays on mount, not on scroll. Step 0 has no delay.
export function rise(step = 0) {
  return `animate-rise${step ? `-${step}` : ""} motion-reduce:animate-none`;
}

// State comes from the parent Stagger's data attribute, so each child needs no observer.
export function staggerChild(index) {
  const settled =
    "group-data-[revealed=true]:translate-y-0 group-data-[revealed=true]:opacity-100";
  return `${MOTION} ${DELAY[Math.min(index, DELAY.length - 1)]} ${HELD} ${settled}`;
}

// data-revealed lets the print stylesheet show blocks nobody scrolled to.
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const { ref, revealed } = useReveal();
  return (
    <Tag
      ref={ref}
      data-revealed={revealed}
      className={`${MOTION} ${revealed ? SETTLED : HELD} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Keep a stagger inside one band, or two bands arrive as one long list.
export function Stagger({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  const { ref, revealed } = useReveal();
  return (
    <Tag
      ref={ref}
      data-revealed={revealed}
      className={`group ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
