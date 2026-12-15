export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  // Serve static pages & assets directly from Cloudflare Pages
  const staticPaths = new Set([
    "/",
    "/index.html",
    "/privacy-policy",
    "/privacy-policy.html",
    "/terms",
    "/terms.html",
    "/logo.jpeg",
  ]);

  if ((request.method === "GET" || request.method === "HEAD") && staticPaths.has(url.pathname)) {
    return context.next();
  }

  // Forward all other paths (e.g. /payment, Tripay webhooks, APIs) to Domainesia via payment.elvisiongroup.com
  const targetUrl = new URL(request.url);
  targetUrl.hostname = "payment.elvisiongroup.com";

  return fetch(new Request(targetUrl.toString(), request));
}
