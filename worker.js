export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const proto =
      request.headers.get("X-Forwarded-Proto") ??
      url.protocol.replace(":", "");

    if (proto === "http") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
