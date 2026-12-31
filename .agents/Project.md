# Project

Site for a barge fleeting and dock leasing company. Most visitors call from a dock with one bar of signal, so every page must draw fast.

## Build and run

- Node 22. Nothing to configure.
- `npm install`, `npm start` (port 3000), `npm run build`.
- `npm run lint` and `npm run format:check` must pass before landing.

## How pages are served

- After `react-scripts build`, `scripts/PrerenderService.js` bundles a Node copy of the app with esbuild and writes each route's markup and head to its own file. `vercel.json` points each path at that file, so a new route needs a line in its route list. Any other path gets `404.html`, prerendered the same way, with a 404 status.
- Titles and descriptions live in the route table, `src/constants/routes/RouteConstants.js`.
- The router is home-made: `src/context/routes/RouterContext.js` with its own Link in `src/components/routes/Link.js`. Never add react-router.
- `scripts/BundleStartService.js` holds the bundle until first paint, retries twice on a widening gap, and starts background tabs on a timer. Don't remove it: a page that looks done but isn't wired up is worse than a slow one.

## Where things live

- Yards, rates, services, hours, FAQ and phone number live in `src/constants/<domain>/`.
- Two files repeat some of these by hand, so change them together: `public/llms.txt` holds both addresses, both rates and the phone number, and the descriptions in `public/index.html` hold the phone number.
- `scripts/JSONLDService.js` builds the Schema.org graph and geo meta from the facility records, so coordinates are written once.
- The quote modal and the contact page share `src/services/inquiries/InquiryFormService.js`, which posts to a Supabase edge function. Its fields are in `src/constants/inquiries/InquiryFormConstants.js` and its rules in `src/utils/inquiries/InquiryFormUtility.js`.
- Phone and map links are built in `src/utils/contact/ContactLinkUtility.js`. The click tracker matches the map link's host and path.
- The coast drawing is `public/images/upper-texas-coast.svg`. `src/constants/charts/ChartConstants.js` holds its edges and labels, and a yard's mark is placed from its latitude and longitude. `CoastChart` is the live chart; `ChartGround` is the still one behind page headers.
- Aerials live in `public/images/`, named `<name>-<width>.webp`, with their captions in `AerialConstants.js`, `AboutConstants.js` and the contact page's `Location.jsx`.
- `placeholder` in the route table shapes a route's loading frame to its page; `RouteFallback` reads it.

## Design

- The chart of the upper Texas coast is the signature. Home and Services open on the live chart. Every other page opens on the still one, and on plain paper on phones.
- Colors are paper, a deeper paper for alternate bands, ink and chart water, with a near-black closing band and footer. There is no accent color; other color comes only from photographs. `src/styles/tailwind.css` is the only place a color is set.
- Headings and figures are Barlow Condensed in sentence case, everything else IBM Plex Sans. Nothing is under 13px and no line runs past 75 characters.
- One solid button leads a band and the rest are outlined. Buttons and navigation items are in Title Case, and every tap target is at least 44px.
- A section is a heading, one short line, then a table, a ruled list, a map or an aerial. No rows of matching cards, no box inside a box, no tiny capital labels.
- Aerials are public-domain USGS pictures, credited "Aerial: USGS". Caption the area, never the property, and never outline a parcel: the yard positions are approximate.
- The tow film closes Home, Services and About. The legal pages and the 404 close without it, and Contact has no closing band.
- A first visit draws at once. Only the chart moving to a yard and a short fade between pages move, and both stop under reduced motion. Nothing waits for a scroll to appear.
- Copy is plain, short and in the first person plural. Every fact on a page comes from `src/constants/`.

## Gotchas

- Tailwind scales are replaced, not extended. A class naming a missing step compiles to nothing; `scripts/SpacingScaleService.js` catches it during lint.
- Google tags stay off while their IDs in `src/constants/tracking/TrackingConfig.js` are blank.
- The sitemap carries the build date.
