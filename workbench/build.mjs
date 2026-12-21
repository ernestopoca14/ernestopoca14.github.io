// Run after Quartz so the field test uses the same article and photos as the archive.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs"
import { createHash } from "node:crypto"
const article = readFileSync("public/posts/3d-printing-calibration.html", "utf8").match(
  /<article[^>]*>([\s\S]*?)<\/article>/,
)?.[1]
if (!article) throw Error("Missing calibration article")
const template = readFileSync("workbench/workbench.html", "utf8")
if (!template.includes("<!--ARTICLE-->")) throw Error("Missing article slot")
const body = article.replace(/<a role="anchor"[^>]*>[\s\S]*?<\/a>/g, "").replaceAll('="../', '="./')
for (const ext of ["css", "js"])
  copyFileSync("workbench/workbench." + ext, "public/workbench." + ext)
// A content hash in the URL, so a browser never pairs a new page with a cached old style or script.
const v = (ext) =>
  createHash("sha256")
    .update(readFileSync("workbench/workbench." + ext))
    .digest("hex")
    .slice(0, 10)
const page = template
  .replace('href="./workbench.css"', () => `href="./workbench.css?v=${v("css")}"`)
  .replace('src="./workbench.js"', () => `src="./workbench.js?v=${v("js")}"`)
if (!page.includes("workbench.css?v=") || !page.includes("workbench.js?v="))
  throw Error("Missing workbench asset links")
writeFileSync(
  "public/index.html",
  page.replace("<!--ARTICLE-->", () => body),
)
