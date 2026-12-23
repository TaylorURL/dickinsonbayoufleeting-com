// Colours resolve to custom properties, so the surface an element sits on picks
// the mode.

const colour = (token) => `var(--color-${token})`;

// quick: colour under the pointer; settle: a control or a page changing state;
// chart: the coast moving in on a yard.
const DURATION = { quick: 150, settle: 300, chart: 520 };

const CURVE = {
  settle: "cubic-bezier(0.22, 1, 0.36, 1)",
  chart: "cubic-bezier(0.45, 0, 0.15, 1)",
};

const ms = (n) => `${n}ms`;

// Each style sets size, leading, tracking and weight. -mobile pairs hand over
// at 900 instead of clamps.
const TYPE = {
  // Barlow Condensed, sentence case.
  hero: ["3.75rem", "60px", "-0.01em", "600"],
  "hero-mobile": ["2.375rem", "39px", "-0.005em", "600"],
  h1: ["3.25rem", "54px", "-0.005em", "600"],
  "h1-mobile": ["2.125rem", "36px", "-0.005em", "600"],
  h2: ["2.5rem", "42px", "0em", "600"],
  "h2-mobile": ["1.875rem", "32px", "0em", "600"],
  h3: ["1.625rem", "30px", "0em", "600"],
  h4: ["1.375rem", "26px", "0.005em", "600"],
  h5: ["1.1875rem", "24px", "0.005em", "600"],
  figure: ["2.25rem", "38px", "0em", "600"],

  // IBM Plex Sans.
  lead: ["1.125rem", "28px", "0em", "400"],
  "lead-mobile": ["1.0625rem", "26px", "0em", "400"],
  base: ["1rem", "25px", "0em", "400"],
  small: ["0.9375rem", "22px", "0em", "400"],
  "small-strong": ["0.9375rem", "22px", "0em", "600"],
  micro: ["0.875rem", "20px", "0em", "500"],
  caption: ["0.8125rem", "18px", "0em", "400"],
};

const fontSize = Object.fromEntries(
  Object.entries(TYPE).map(
    ([step, [size, lineHeight, letterSpacing, fontWeight]]) => [
      step,
      [size, { lineHeight, letterSpacing, fontWeight }],
    ],
  ),
);

module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  // Touch screens keep a tapped control in its hover state, so hover only
  // applies on a pointer that can really hover.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    // Replaces Tailwind's palette outright, so a literal like `bg-slate-800`
    // can't bypass the theme modes.
    colors: {
      transparent: "transparent",
      current: "currentColor",

      bg: colour("bg"),
      "bg-deep": colour("bg-deep"),
      surface: colour("surface"),

      // The action colour: the strongest ink the band has. Use it once per
      // band, or it stops meaning anything.
      highlight: colour("highlight"),
      "highlight-hover": colour("highlight-hover"),
      "highlight-ring": colour("highlight-ring"),

      // One weight separates and one divides. Nothing sits between them.
      border: colour("border"),
      "border-strong": colour("border-strong"),
      "field-border": colour("field-border"),
      // The well a field sits in; separate from bg-deep, which sets how dark
      // the hull is.
      "field-surface": colour("field-surface"),

      primary: colour("text-primary"),
      secondary: colour("text-secondary"),
      faint: colour("text-faint"),
      muted: colour("text-muted"),
      "on-highlight": colour("text-on-highlight"),

      danger: colour("danger"),
      "danger-soft": colour("danger-soft"),

      "layer-1": colour("layer-1"),
      "layer-2": colour("layer-2"),
      "overlay-scrim": colour("overlay-scrim"),
    },

    // Bands and pictures are square; anything with an edge of its own takes sm.
    borderRadius: {
      sm: "3px",
    },

    // 4px base; 5 (20px) is the phone gutter. Entries after the numbers are
    // page lengths, not spaces.
    spacing: {
      0: "0px",
      px: "1px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      5: "20px",
      6: "24px",
      7: "32px",
      8: "40px",
      9: "48px",
      10: "64px",
      11: "80px",

      gutter: "var(--gutter)",
      band: "var(--band-pad)",
      "grid-gutter": "var(--grid-gutter)",
      nav: "var(--nav-bar)",
      chrome: "var(--chrome-height)",
      anchor: "var(--anchor-offset)",
      "plate-top": "var(--plate-pad-top)",
      "control-lg": "var(--control-lg)",
      "control-md": "var(--control-md)",
      "nav-logo": "var(--nav-logo-height)",
      "footer-logo": "var(--footer-logo-height)",

      // The coast chart and the aerials set against it.
      hero: "var(--hero-height)",
      tow: "var(--tow-height)",
      "chart-band": "var(--chart-band)",
      slice: "var(--slice)",
      "slice-open": "var(--slice-open)",
      "rule-crumb": "18px",
    },

    // Condensed for headings and figures, body for everything read as a line.
    fontFamily: {
      condensed: [
        "Barlow Condensed",
        "Barlow Condensed Fallback",
        "Arial Narrow",
        "Liberation Sans Narrow",
        "sans-serif",
      ],
      body: [
        "IBM Plex Sans",
        "IBM Plex Sans Fallback",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "sans-serif",
      ],
    },

    fontSize,

    // Tracking belongs to the type step.
    letterSpacing: {},

    // Named depths, so the bar can never end up under its own drawer.
    zIndex: {
      behind: "-1",
      raised: "1",
      overlay: "2",
      rail: "40",
      drawer: "49",
      nav: "50",
      modal: "100",
    },

    // Prose caps are in ch of the body face; both keep a line under 75 letters.
    maxWidth: {
      prose: "60ch",
      "prose-tight": "46ch",
      head: "760px",
      palette: "620px",
      "plate-title": "640px",
      "plate-lede": "520px",
      legal: "600px",
      container: "var(--container-max)",
    },

    // Written literally rather than read from a token: a media query cannot
    // resolve a custom property.
    screens: {
      xs: "540px",
      sm: "720px",
      // The one breakpoint the design turns on: the full bar appears, band
      // padding opens up, and mobile type styles hand over to desktop.
      md: "900px",
      lg: "1080px",
      xl: "1240px",
    },

    extend: {
      borderWidth: {
        DEFAULT: "1px",
      },

      // On the dark side depth comes from a lit edge, not a blur: a black
      // shadow on a near-black ground disappears.
      boxShadow: {
        lg: "var(--shadow-lg)",
        raise: "var(--shadow-raise)",
        focus: "var(--ring-focus)",
      },

      transitionTimingFunction: CURVE,

      transitionDuration: Object.fromEntries(
        Object.entries(DURATION).map(([name, time]) => [name, ms(time)]),
      ),

      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        arrive: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },

      animation: {
        rise: `rise ${ms(DURATION.settle)} ${CURVE.settle} both`,
        arrive: `arrive ${ms(DURATION.settle)} ${CURVE.settle} both`,
        // The film over its own still.
        "film-in": `arrive ${ms(DURATION.settle)} ${CURVE.settle} both`,
      },

      minHeight: {
        // The height of one line of whatever the element is set in, so an
        // error slot holds its place whether or not it has words in it.
        line: "1lh",
        "control-lg": "var(--control-lg)",
        "control-md": "var(--control-md)",
        field: "var(--field-min-height)",
        "plate-page": "var(--plate-page)",
      },

      maxHeight: {
        field: "var(--field-max-height)",
      },
    },
  },
  plugins: [],
};
