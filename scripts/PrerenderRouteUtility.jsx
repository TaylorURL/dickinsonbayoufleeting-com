// Bundled for Node by scripts/PrerenderService.js and called once per route. The App is
// handed the path because a render with no address bar can't know it otherwise.
import { prerenderToNodeStream } from "react-dom/static";
import App from "../src/App";

export { ROUTES, NOT_FOUND_META } from "../src/constants/routes/RouteConstants";
export {
  BREADCRUMB_SCRIPT_ID,
  breadcrumbSchema,
} from "../src/utils/seo/BreadcrumbSchemaUtility";

// Never stream a boundary apart: in a static file the swap only delays first paint.
const NEVER_STREAM_SEPARATELY = Number.MAX_SAFE_INTEGER;

function read(stream) {
  return new Promise((resolve, reject) => {
    let html = "";
    stream.on("data", (chunk) => {
      html += chunk;
    });
    stream.on("end", () => resolve(html));
    stream.on("error", reject);
  });
}

/**
 * @param {string} route The path to render, as the browser would ask for it.
 * @returns {Promise<string>} The markup that belongs inside that route's #root.
 */
export async function renderRoute(route) {
  const errors = [];
  const { prelude } = await prerenderToNodeStream(<App path={route} />, {
    progressiveChunkSize: NEVER_STREAM_SEPARATELY,
    onError(error) {
      errors.push(error);
    },
  });
  const html = await read(prelude);
  if (errors.length) throw errors[0];
  return html;
}
