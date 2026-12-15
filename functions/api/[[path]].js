export async function onRequest(context) {
  const { request, params } = context;
  const url = new URL(request.url);
  const backend = "https://secureauth-aimz.onrender.com";
  const path = Array.isArray(params.path) ? params.path.join("/") : (params.path || "");
  const target = `${backend}/api/${path}${url.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host");

  const init = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (!["GET", "HEAD"].includes(request.method)) {
    init.body = request.body;
  }

  return fetch(target, init);
}
