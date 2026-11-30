import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderHtmlContent } from "../src/server/RenderHtml";

const htmlPath = resolve("static/index.html");
const siteHost = process.env.CLIENT_SITE_HOST || "openfront.io";

if (!process.env.GIT_COMMIT || process.env.GIT_COMMIT === "unknown") {
  throw new Error("GIT_COMMIT must be set when rendering the client-only shell");
}
if (!process.env.TURNSTILE_SITE_KEY) {
  throw new Error("TURNSTILE_SITE_KEY must be set when rendering the client-only shell");
}

const html = await renderHtmlContent(htmlPath, {
  perServer: false,
  siteHost,
});

await writeFile(htmlPath, html, "utf8");
console.log(`Rendered client-only OpenFront shell for ${siteHost}`);
