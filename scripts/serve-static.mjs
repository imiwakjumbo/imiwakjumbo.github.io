#!/usr/bin/env node
/**
 * Minimal concurrent static file server for the exported site.
 *
 * Mirrors the GitHub Pages behaviour the tests rely on:
 *  - directory paths resolve to index.html,
 *  - a directory path without a trailing slash redirects to the slashed form,
 *  - unknown paths respond 404 with the generated 404.html body.
 *
 * Unlike Python's http.server it handles concurrent requests, which the
 * parallel Playwright projects require.
 */
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const ROOT = join(process.cwd(), "out");
const PORT = Number(process.env.PORT ?? 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

function safeResolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const normalized = normalize(clean).replace(/^(\.\.[/\\])+/, "");
  return join(ROOT, normalized);
}

function serveNotFound(res) {
  const notFound = join(ROOT, "404.html");
  const body = existsSync(notFound) ? readFileSync(notFound) : Buffer.from("Not found");
  res.writeHead(404, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Length": body.length,
  });
  res.end(body);
}

const server = createServer((req, res) => {
  try {
    const filePath = safeResolve(req.url ?? "/");

    if (!filePath.startsWith(ROOT)) {
      serveNotFound(res);
      return;
    }

    const stats = existsSync(filePath) ? statSync(filePath) : null;

    if (stats?.isDirectory()) {
      if (!req.url?.endsWith("/")) {
        res.writeHead(301, { Location: `${req.url}/` });
        res.end();
        return;
      }
      const index = join(filePath, "index.html");
      if (existsSync(index)) {
        streamFile(index, req, res);
        return;
      }
      serveNotFound(res);
      return;
    }

    if (stats?.isFile()) {
      streamFile(filePath, req, res);
      return;
    }

    // Extensionless path may be a directory without a trailing slash.
    const asDirectory = `${filePath}/index.html`;
    if (existsSync(asDirectory)) {
      res.writeHead(301, { Location: `${req.url}/` });
      res.end();
      return;
    }

    serveNotFound(res);
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Internal server error");
  }
});

function streamFile(filePath, req, res) {
  const type = MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  const { size } = statSync(filePath);
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": size,
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  const stream = createReadStream(filePath);
  stream.pipe(res);
  stream.on("error", () => {
    res.destroy();
  });
}

server.listen(PORT, "127.0.0.1", () => {
  console.log(`static server for ${ROOT} at http://127.0.0.1:${PORT}/`);
});
