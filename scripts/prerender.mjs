import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const outputDirectory = path.resolve("dist");
const routePaths = [
  "/",
  "/conocenos",
  "/servicios",
  "/presupuesto",
  "/contacto",
  "/aviso-legal",
  "/privacidad",
  "/cookies",
];
const metadataAttributes = [
  ["name", "description"],
  ["name", "robots"],
  ["property", "og:type"],
  ["property", "og:locale"],
  ["property", "og:site_name"],
  ["property", "og:title"],
  ["property", "og:description"],
  ["property", "og:url"],
  ["property", "og:image"],
  ["property", "og:image:alt"],
  ["name", "twitter:card"],
  ["name", "twitter:title"],
  ["name", "twitter:description"],
  ["name", "twitter:image"],
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setHeadTag(html, matcher, tag) {
  if (matcher.test(html)) return html.replace(matcher, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setMetadata(html, metadata) {
  const entries = [
    ["name", "description", metadata.description],
    ["name", "robots", metadata.robots],
    ["property", "og:type", "website"],
    ["property", "og:locale", "es_ES"],
    ["property", "og:site_name", "CostaPresión Málaga"],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["property", "og:url", metadata.canonical],
    ["property", "og:image", metadata.image],
    ["property", "og:image:alt", "CostaPresión Málaga"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", metadata.title],
    ["name", "twitter:description", metadata.description],
    ["name", "twitter:image", metadata.image],
  ];

  html = setHeadTag(
    html,
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(metadata.title)}</title>`,
  );
  html = setHeadTag(
    html,
    /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
  );

  for (const [attribute, key, value] of entries) {
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matcher = new RegExp(
      `<meta\\b(?=[^>]*\\b${attribute}=["']${escapedKey}["'])[^>]*\\/?>`,
      "i",
    );
    const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
    html = setHeadTag(html, matcher, tag);
  }

  return html;
}

const server = await createServer({
  mode: "production",
  configFile: path.resolve("vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const [{ default: App }, { getSeoMetadata }] = await Promise.all([
    server.ssrLoadModule("/src/App.tsx"),
    server.ssrLoadModule("/src/config/seo.ts"),
  ]);
  const template = await readFile(path.join(outputDirectory, "index.html"), "utf8");

  for (const routePath of routePaths) {
    const markup = renderToString(createElement(App, { initialPath: routePath }));
    let html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${markup}</div>`,
    );

    if (!html.includes(markup)) {
      throw new Error(`Could not prerender route ${routePath}.`);
    }

    html = setMetadata(html, getSeoMetadata(routePath));
    const outputPath =
      routePath === "/"
        ? path.join(outputDirectory, "index.html")
        : path.join(outputDirectory, routePath.slice(1), "index.html");

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }
} finally {
  await server.close();
}
