import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const base = fileURLToPath(new URL("../dist/", import.meta.url));
const types = {
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain",
};
const portArg = process.argv.indexOf("--port");
const port = Number(
  process.env.PORT || (portArg >= 0 ? process.argv[portArg + 1] : 5173),
);
createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    const file = path.resolve(
      base,
      "." + (name === "/" ? "/index.html" : name),
    );
    if (!file.startsWith(base)) {
      res.writeHead(403).end();
      return;
    }
    const bytes = await readFile(file);
    res
      .writeHead(200, {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
      })
      .end(bytes);
  } catch {
    res.writeHead(404).end("File not found");
  }
}).listen(port, "0.0.0.0", () => console.log("Local preview on port " + port));
