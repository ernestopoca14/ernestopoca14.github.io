import { readFileSync } from "node:fs"
import { h } from "preact"
import { pathToRoot } from "./shared.js"

const Shell = ({ fileData }) => {
  const base = pathToRoot(fileData.slug)
  return h(
    "nav",
    { class: "journal-nav", "aria-label": "Main" },
    h("a", { href: base + "/#projects" }, "Projects"),
    h("a", { href: base + "/topics" }, "Topics"),
    h("a", { href: base + "/posts/" }, "Timeline"),
  )
}
Shell.css = readFileSync(new URL("./journal.css", import.meta.url), "utf8")
export const SiteShell = () => Shell

// Keep the experiment self-contained. Quartz strips .html from ordinary content assets.
const boot = readFileSync(new URL("./bench.html", import.meta.url), "utf8")
Shell.afterDOMLoaded = `document.addEventListener("nav", () => {
  const frame = document.querySelector("iframe.boot-lab")
  if (frame && !frame.srcdoc) frame.srcdoc = ${JSON.stringify(boot).replaceAll("<", "\\u003c")}
})`
