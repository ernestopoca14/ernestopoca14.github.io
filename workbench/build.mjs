// Run after Quartz so the field test uses the same article and photos as the archive.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs"
const article = readFileSync("public/posts/3d-printing-calibration.html", "utf8").match(
  /<article[^>]*>([\s\S]*?)<\/article>/,
)?.[1]
if (!article) throw Error("Missing calibration article")
const template = readFileSync("workbench/workbench.html", "utf8")
if (!template.includes("<!--ARTICLE-->")) throw Error("Missing article slot")
const body = article.replace(/<a role="anchor"[^>]*>[\s\S]*?<\/a>/g, "").replaceAll('="../', '="./')
for (const ext of ["css", "js"])
  copyFileSync("workbench/workbench." + ext, "public/workbench." + ext)
writeFileSync(
  "public/index.html",
  template.replace("<!--ARTICLE-->", () => body),
)
