// Reports the commit this deploy was built from. Never cached, so it can't name
// a build that is no longer served. globalThis: the linter knows browser globals only.
export default function handler(request, response) {
  const build = globalThis.process?.env?.VERCEL_GIT_COMMIT_SHA || "dev";
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.status(200).json({ build });
}
