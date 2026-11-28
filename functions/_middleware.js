// Preview domain guard: canirunleonidacheck.pages.dev (and its per-deployment
// subdomains) is our TEST entry — it serves the site normally so we can check
// changes, but every response carries X-Robots-Tag: noindex so the preview
// host is never indexed. The production domain is untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isPreview = url.hostname === "canirunleonidacheck.pages.dev" || url.hostname.endsWith(".canirunleonidacheck.pages.dev");
  const response = await context.next();
  if (!isPreview) return response;
  const res = new Response(response.body, response);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
