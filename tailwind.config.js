// Every colour, step and layer the site uses is a key here. Colours resolve to custom properties,
// so the surface an element sits on picks the mode and no component forks per mode.

const colour = (token) => `var(--color-${token})`;

// Durations in one table so animations and transitions stay on the same clock. quick: colour
// under the pointer; settle: a control changing state; reveal: a band arriving; step: stagger gap.
const DURATION = { quick: 150, settle: 300, step: 80, reveal: 320 };

const CURVE = {
  settle: "cubic-bezier(0.22, 1, 0.36, 1)",
  swell: "cubic-bezier(0.16, 0.84, 0.32, 1)",
  // The curve a band arrives on: almost all of the travel is spent in the
  // first third, so a block is legible long before it stops moving.
  reveal: "cubic-bezier(0.2, 0, 0, 1)",
};

const ms = (n) => `${n}ms`;

// A stagger is capped at six: past that the delay outlasts the entrance. Animations can't read
// transition-delay, so these steps feed both delay utilities and named animations.
const STEPS = [1, 2, 3, 4, 5, 6];

const stagger = Object.fromEntries(
  STEPS.map((step) => [step, ms(step * DURATION.step)]),
);

const rise = Object.fromEntries(
  [
    ["rise", 0],
    ...STEPS.map((step) => [`rise-${step}`, step * DURATION.step]),
  ].map(([name, delay]) => [
    name,
    `rise ${ms(DURATION.settle)}${delay ? ` ${ms(delay)}` : ""} ${CURVE.swell} both`,
  ]),
);

// The fade with no hold in front of it, written once because two things use it
// and a second copy of the string is a second thing to keep in step.
const arriveNow = `arrive ${ms(DURATION.settle)} ${CURVE.settle} both`;

// One style per utility, each setting size, leading, tracking and weight (family comes from
// font-*). The -mobile pairs hand over at 900, not clamps, so every screen shares one rhythm.
const TYPE = {
  // Condensed, uppercase. The display faces are Bold throughout except h5.
  hero: ["4.75rem", "72px", "-0.01em", "700"],
  "hero-mobile": ["2.75rem", "44px", "-0.01em", "700"],
  h1: ["3.5rem", "56px", "-0.005em", "700"],
  "h1-mobile": ["2.25rem", "38px", "-0.005em", "700"],
  h2: ["2.5rem", "42px", "0em", "700"],
  "h2-mobile": ["1.875rem", "32px", "0em", "700"],
  h3: ["1.75rem", "32px", "0.01em", "700"],
  h4: ["1.375rem", "26px", "0.015em", "700"],
  h5: ["1.125rem", "24px", "0.02em", "600"],

  // Body face, sentence case.
  lead: ["1.1875rem", "30px", "0em", "400"],
  "lead-mobile": ["1.0625rem", "27px", "0em", "400"],
  base: ["1rem", "26px", "0em", "400"],
  small: ["0.875rem", "22px", "0em", "400"],
  "small-strong": ["0.875rem", "22px", "0em", "600"],
  // The one label step. A page whose labels come in three sizes has three
  // labels doing one job and no ranking among them.
  micro: ["0.8125rem", "18px", "0em", "600"],

  // Mono. Eyebrows and codes are set in caps and opened up; data and figures
  // are set as typed, because they are read a character at a time.
  eyebrow: ["0.75rem", "16px", "0.14em", "500"],
  code: ["0.75rem", "16px", "0.06em", "500"],
  data: ["0.875rem", "22px", "0em", "400"],
  figure: ["2rem", "34px", "-0.01em", "700"],
  "figure-sm": ["1.25rem", "24px", "-0.01em", "700"],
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
  // Touch screens keep a tapped control in its hover state, so hover only applies on a pointer
  // that can really hover.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    // Replaces Tailwind's palette outright, so a literal like `bg-slate-800` can't bypass the
    // theme modes.
    colors: {
      transparent: "transparent",
      current: "currentColor",

      bg: colour("bg"),
      "bg-deep": colour("bg-deep"),
      surface: colour("surface"),

      // The action colour: the strongest ink the band has. Use it once per band, or it stops
      // meaning anything.
      highlight: colour("highlight"),
      "highlight-hover": colour("highlight-hover"),
      "highlight-ring": colour("highlight-ring"),

      // One weight separates and one divides. Nothing sits between them.
      border: colour("border"),
      "border-strong": colour("border-strong"),
      "field-border": colour("field-border"),
      // The well a field sits in. Kept separate from bg-deep because a field's contrast with its host
      // is a different question from how dark the hull is.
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
      // The wash the hero and every inner plate read their footage through.
      "plate-scrim": colour("plate-scrim"),
    },

    // Bands and plates are square. Fields and buttons take sm, cards and the dialog md, chips xs.
    // The click ripple sets its own circle radius.
    borderRadius: {
      none: "0px",
      xs: "2px",
      sm: "4px",
      md: "8px",
      full: "999px",
    },

    // Fifteen rungs on a 4px base; 5 (20px) is the phone's page gutter. Entries after the numbers
    // are lengths, not spaces: page measurements that fork at 900 plus layout rules and marks.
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
      12: "96px",
      13: "128px",
      14: "160px",

      gutter: "var(--gutter)",
      band: "var(--band-pad)",
      "grid-gutter": "var(--grid-gutter)",
      nav: "var(--nav-bar)",
      strip: "var(--nav-strip)",
      chrome: "var(--chrome-height)",
      anchor: "var(--anchor-offset)",
      "plate-top": "var(--plate-pad-top)",
      "control-lg": "var(--control-lg)",
      "control-md": "var(--control-md)",
      "control-sm": "var(--control-sm)",
      "nav-logo": "var(--nav-logo-height)",
      "footer-logo": "var(--footer-logo-height)",
      map: "var(--map-height)",
      "map-sm": "var(--map-height-sm)",
      // The index and code columns the legal body and the search palette
      // measure a gutter from rather than reading off a track.
      index: "var(--col-index)",
      "code-sm": "var(--col-code-sm)",

      // Marks. The 1px rule is the site's whole border language, and these are
      // the lengths it is cut to and the two depths a mark is drawn at.
      "icon-sm": "14px",
      "icon-md": "18px",
      "icon-lg": "32px",
      rule: "12px",
      "rule-crumb": "18px",
      "rule-eyebrow": "36px",
      "rule-long": "84px",
    },

    // Three faces, one job each: condensed for headings and figures, body for running text,
    // mono for eyebrows, codes and coordinates.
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
      mono: [
        "JetBrains Mono",
        "JetBrains Mono Fallback",
        "ui-monospace",
        "SFMono-Regular",
        "Menlo",
        "monospace",
      ],
    },

    fontSize,

    // One step, to close up display type. All other text uses the tracking its type step sets.
    letterSpacing: {
      tight: "-0.01em",
    },

    // Named depths, so the bar can never end up under its own drawer.
    zIndex: {
      behind: "-1",
      base: "0",
      raised: "1",
      overlay: "2",
      rail: "40",
      scrim: "48",
      drawer: "49",
      nav: "50",
      modal: "100",
      pointer: "9999",
    },

    // Prose caps are in ch (body face); headline caps in em (display face). The pixel measures
    // are the widths of the plate, the hero and the legal body.
    maxWidth: {
      prose: "52ch",
      "prose-tight": "46ch",
      title: "12em",
      display: "14em",
      head: "980px",
      palette: "620px",
      hero: "920px",
      "plate-title": "1100px",
      "plate-lede": "720px",
      "hero-lede": "620px",
      legal: "640px",
      container: "var(--container-max)",
    },

    // Written literally rather than read from a token: a media query cannot
    // resolve a custom property.
    screens: {
      xs: "540px",
      sm: "720px",
      // The one breakpoint the design turns on: utility strip appears, band padding goes 64 to 96,
      // and mobile type styles hand over to desktop.
      md: "900px",
      lg: "1080px",
      xl: "1240px",
      // Where the gutter finally clears the scroll rail: the 1280px container plus twice the rail's
      // ~150px, with a little spare. Narrower, the rail sits on the text.
      rail: "1800px",
      // Wide, short laptop screens. Without this the hero stacks past the fold at 1280x800,
      // where most readers first see the site.
      laptop: { raw: "(min-width: 1080px) and (max-height: 900px)" },
    },

    extend: {
      // The 1px seam is the site's whole border language; 2px is an accent
      // mark and 3px is the heavy accent. Nothing else is drawn.
      borderWidth: {
        DEFAULT: "1px",
        2: "2px",
        3: "3px",
      },

      // On the dark side depth comes from a lit edge, not a blur: a black shadow on a near-black
      // ground disappears.
      boxShadow: {
        lg: "var(--shadow-lg)",
        raise: "var(--shadow-raise)",
        focus: "var(--ring-focus)",
        // A one-pixel edge drawn as a shadow rather than a border, for a
        // control that must not gain a layout box when it gains its outline.
        edge: "0 0 0 1px var(--color-border)",
      },

      // --curve-settle for state changes and entrances, --curve-swell for reveals that should feel
      // like water. No overshoot: a control that springs past its size reads as a toy.
      transitionTimingFunction: CURVE,

      transitionDuration: {
        reveal: ms(DURATION.reveal),
        quick: ms(DURATION.quick),
        settle: ms(DURATION.settle),
      },

      // One delay rhythm, six steps. Every entrance on the page counts off
      // these and no others, so two bands never arrive on different clocks.
      transitionDelay: stagger,

      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        arrive: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "click-ripple": {
          to: { transform: "scale(4.5)", opacity: "0" },
        },
      },

      // Animations can't read transition-delay, so each of the six delay steps is its own
      // named animation.
      animation: {
        ...rise,
        // Hidden while a cached chunk arrives, then brought up. `both` keeps the first frame's opacity
        // through the delay, so a fast route doesn't flash a placeholder.
        arrive: `arrive ${ms(DURATION.settle)} ${ms(6 * DURATION.step)} ${CURVE.settle} both`,
        // The same fade with no hold, for the route whose markup came in the document: there is
        // nothing to wait for, so a hold would only hide a page that is already there.
        "arrive-now": arriveNow,
        // And for the film over the poster it replaces. The two are the same
        // picture, so the clip comes up rather than cutting in.
        "film-in": arriveNow,
        "click-ripple": `click-ripple ${ms(DURATION.settle)} ${CURVE.settle} forwards`,
      },

      // A thumb needs the same reach across a control as down it, so the step
      // a tap target is held to is the same one in both directions.
      minWidth: {
        "control-lg": "var(--control-lg)",
        "control-md": "var(--control-md)",
        "control-sm": "var(--control-sm)",
      },

      minHeight: {
        // The height of one line of whatever the element is set in, so an
        // error slot holds its place whether or not it has words in it.
        line: "1lh",
        "control-lg": "var(--control-lg)",
        "control-md": "var(--control-md)",
        "control-sm": "var(--control-sm)",
        field: "var(--field-min-height)",
        "plate-hero": "var(--plate-hero)",
        "plate-page": "var(--plate-page)",
      },

      maxHeight: {
        field: "var(--field-max-height)",
      },
    },
  },
  plugins: [],
};
