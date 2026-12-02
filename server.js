// Tiny zero-dependency dev server for The Harsun Theory site.
//   npm run dev       serve this folder and open the browser (picks a free port from 5500)
//   npm run preview   build, then serve dist/ exactly as it will be deployed
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const dirArg = process.argv.indexOf("--dir");
const ROOT = path.resolve(__dirname, dirArg > -1 ? process.argv[dirArg + 1] : ".");
const portArg = process.argv.indexOf("--port");
const START_PORT = Number(portArg > -1 ? process.argv[portArg + 1] : process.env.PORT) || 5500;
const OPEN = !process.argv.includes("--no-open");

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".xml": "application/xml",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".txt": "text/plain; charset=utf-8",
};

function send(res, status, file) {
  fs.readFile(file, (err, data) => {
    if (err) {
      const notFound = path.join(ROOT, "404.html");
      if (status !== 404 && fs.existsSync(notFound)) return send(res, 404, notFound);
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404 Not Found");
    }
    res.writeHead(status, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(req.url.split("?")[0]); } catch { urlPath = "/"; }
  if (urlPath.endsWith("/")) urlPath += "index.html";
  const file = path.normalize(path.join(ROOT, urlPath));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  console.log(`  ${new Date().toLocaleTimeString()}  ${req.method} ${req.url}`);
  send(res, 200, file);
});

let port = START_PORT;
server.on("error", (e) => {
  if (e.code === "EADDRINUSE" && port < START_PORT + 20) {
    console.log(`  Port ${port} is busy, trying ${port + 1}...`);
    server.listen(++port);
  } else { console.error(e); process.exit(1); }
});
server.once("listening", () => {
  const url = `http://localhost:${server.address().port}`;
  console.log(`\n  THE HARSUN THEORY - ${dirArg > -1 ? "preview of " + path.basename(ROOT) + "/" : "dev server"} running\n`);
  console.log(`  Local:  ${url}`);
  console.log("  Stop:   press Ctrl + C\n");
  if (OPEN) {
    const cmd = process.platform === "win32" ? `start "" "${url}"` : process.platform === "darwin" ? `open "${url}"` : `xdg-open "${url}"`;
    exec(cmd);
  }
});
server.listen(port);
