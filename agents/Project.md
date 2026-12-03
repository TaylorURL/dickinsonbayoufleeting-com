# Project

Site for a barge fleeting and dock leasing company. Most visitors call from a dock with one bar of signal, so every page must draw fast.

## Build and run

- Node 22. Nothing to configure.
- `npm install`, `npm start` (port 3000), `npm run build`.
- `npm run lint` and `npm run format:check` must pass before landing.

## How pages are served

- After `react-scripts build`, `scripts/prerender.js` bundles a Node copy of the app with esbuild and writes each route's markup and head to its own file. `vercel.json` points each path at that file, so a new route needs a line in its route list.
- Titles and descriptions live in the route table, `src/constants/routes/RouteConstants.js`.
- The router is home-made: `src/context/routes/RouterContext.js` with its own Link in `src/components/routes/Link.js`. Never add react-router.
- `scripts/start-bundle-after-paint.js` holds the bundle until first paint, retries twice on a widening gap, and starts background tabs on a timer. Don't remove it: a page that looks done but isn't wired up is worse than a slow one.

## Where things live

- Yards, rates, services, hours, FAQ and phone number live in `src/constants/<domain>/`.
- `scripts/build-jsonld.js` builds the Schema.org graph and geo meta from the facility records, so coordinates are written once.
- The quote modal and the contact page share `src/services/inquiries/InquiryFormService.js`, which posts to a Supabase edge function.

## Gotchas

- Tailwind scales are replaced, not extended. A class naming a missing step compiles to nothing; `scripts/check-spacing-scale.js` catches it during lint.
- Google tags stay off while their IDs in `src/constants/tracking/TrackingConfig.js` are blank.
- The sitemap carries the build date.
