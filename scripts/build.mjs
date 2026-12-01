import { build, transform } from "esbuild";
import { mkdir, cp, copyFile, readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
process.chdir(root);
const dist = "dist";
await mkdir(dist, { recursive: true });
await cp("assets", dist + "/assets", { recursive: true });
for (const [family, file] of [
  ["bricolage-grotesque", "display"],
  ["dm-sans", "body"],
]) {
  const source = "node_modules/@fontsource-variable/" + family + "/";
  await copyFile(
    source + "files/" + family + "-latin-wght-normal.woff2",
    dist + "/assets/" + file + ".woff2",
  );
  await copyFile(
    source + "LICENSE",
    dist + "/assets/" + family + "-license.txt",
  );
}
await mkdir(".build", { recursive: true });
try {
  await build({
    entryPoints: ["src/App.tsx"],
    bundle: true,
    platform: "node",
    packages: "external",
    outfile: ".build/render.mjs",
    format: "esm",
    jsx: "automatic",
  });
  const { renderPage, structuredData } = await import(
    pathToFileURL(path.resolve(".build/render.mjs"))
  );
  const css = (
    await transform(await readFile("src/style.css", "utf8"), {
      loader: "css",
      minify: true,
    })
  ).code;
  const js = (
    await build({
      entryPoints: ["src/browser.ts"],
      target: "es2022",
      format: "iife",
      minify: true,
      write: false,
    })
  ).outputFiles[0].text;
  const html =
    '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fff1d0"><title>Wafflicious | Dessert Menu · Kalwa, Thane</title><meta name="description" content="Explore the Wafflicious Kalwa menu. Compare prices for waffle-wiches, waffle cakes, mini pancakes, popsicles and bowls, and find party booking details."><meta property="og:type" content="website"><meta property="og:title" content="Wafflicious · The dessert menu"><meta property="og:description" content="Fresh. Crispy. Delicious. Explore 57 desserts at Wafflicious in Kalwa, Thane."><meta property="og:image" content="./assets/brand.webp"><link rel="icon" href="./assets/brand.webp"><style>' +
    css +
    '</style><script type="application/ld+json">' +
    JSON.stringify(structuredData).replaceAll("<", "\\u003c") +
    "</script></head><body>" +
    renderPage() +
    "<script>" +
    js +
    "</script></body></html>";
  await writeFile(dist + "/index.html", html);
  // Embed local assets for the offline double-click preview. Production keeps images cacheable.
  let standalone = html;
  for (const url of new Set(
    html.match(/\.\/assets\/[\w.-]+\.(?:woff2|webp)/g),
  )) {
    const mime = url.endsWith("woff2") ? "font/woff2" : "image/webp";
    const data = await readFile(path.join(dist, url));
    standalone = standalone.replaceAll(
      url,
      "data:" + mime + ";base64," + data.toString("base64"),
    );
  }
  const licenses = await Promise.all(["dm-sans", "bricolage-grotesque"].map(family => readFile(dist + "/assets/" + family + "-license.txt", "utf8")));
  standalone = standalone.replace("</head>", "<script type=\"text/plain\" id=\"font-licenses\">" + licenses.join("\n\n") + "</script></head>");
  await writeFile("Wafflicious-Menu.html", standalone);
  console.log("Built the static frontend and offline preview.");
} finally {
  await rm(".build", { force: true, recursive: true });
}
