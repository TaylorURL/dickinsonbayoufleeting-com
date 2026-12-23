import { AERIAL_CREDIT } from "../../constants/facilities/AerialConstants";

const WIDTHS = [720, 1000];

const srcSet = ({ src, widths = WIDTHS }) =>
  widths.map((width) => `${src}-${width}.webp ${width}w`).join(", ");

// A lazy aerial with its place and credit. Files are named `<src>-<width>.webp`.
export function AerialFigure({ aerial, sizes, className = "" }) {
  return (
    <figure className={`m-0 flex flex-col gap-2 ${className}`.trim()}>
      <picture>
        {aerial.short ? (
          <source
            media="(max-width: 1079.98px)"
            srcSet={srcSet(aerial.short)}
            sizes={sizes}
            width={aerial.short.width}
            height={aerial.short.height}
          />
        ) : null}
        <img
          src={`${aerial.src}-1000.webp`}
          srcSet={srcSet(aerial)}
          sizes={sizes}
          alt={aerial.alt}
          width={aerial.width}
          height={aerial.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </picture>
      <figcaption className="flex flex-wrap justify-between gap-x-5 text-caption text-faint">
        <span>{aerial.place}</span>
        <span>{AERIAL_CREDIT}</span>
      </figcaption>
    </figure>
  );
}
