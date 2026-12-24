// Tiny local server for trying the store on your PC: bun serve.js
// It is not needed on Render (Render serves the static files itself).
const root = import.meta.dir;
const port = Number(process.env.PORT) || 8080;
// HOST=0.0.0.0 lets a phone on the same Wi-Fi open the store. Default is this PC only.
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".apk": "application/vnd.android.package-archive",
  ".md": "text/plain; charset=utf-8",
};

Bun.serve({
  port,
  hostname: host,
  fetch(request) {
    const url = new URL(request.url);
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";
    const path = root + rel;
    if (!path.startsWith(root)) return new Response("Not found", { status: 404 });
    const file = Bun.file(path);
    return file.exists().then((ok) => {
      if (!ok) return new Response("Not found", { status: 404 });
      const ext = path.slice(path.lastIndexOf("."));
      const headers = { "Content-Type": types[ext] || "application/octet-stream" };
      if (ext === ".apk") headers["Content-Disposition"] = 'attachment; filename="' + path.slice(path.lastIndexOf("/") + 1) + '"';
      return new Response(file, { headers });
    });
  },
});

console.log("App store running at http://" + host + ":" + port + "/");
