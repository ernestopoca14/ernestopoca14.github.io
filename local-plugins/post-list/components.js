import { h } from "preact"
import { AREA_NAME, fmtDate, ill, posts } from "../site-shell/shared.js"

const featured = "posts/my-hard-drive-died"
const art = {
  "3d-printing-calibration": "tiles",
  "fit-card-calibration": "card",
  "microcord-pliers-handles": "pliers",
  "ipad-second-monitor-stand": "tablet",
  "restored-a-backup": "terminal",
  "telegram-brief-n8n": "report",
  "offsite-backup-budget": "drive",
  "troubleshooting-home-assistant": "terminal",
}

function drawing(post) {
  const key = post.slug === featured ? "drive" : (art[post.slug.split("/").pop()] ?? post.drawing)
  return h("span", {
    class: "sketch",
    "aria-hidden": "true",
    dangerouslySetInnerHTML: { __html: ill(key) },
  })
}

function entry(post, lead = false) {
  return h(
    "a",
    { href: "./" + post.slug, class: (lead ? "lead" : "story") + " area-" + post.area },
    drawing(post),
    h(
      "span",
      { class: "story-copy" },
      h(
        "span",
        { class: "kicker" },
        lead ? "Featured project" : AREA_NAME[post.area],
        " · ",
        post.minutes,
        " min",
      ),
      h(lead ? "h2" : "h3", null, post.title),
      lead
        ? h(
            "span",
            { class: "deck" },
            "The operating system was on a healthy disk. Why did losing the other one stop Linux?",
          )
        : null,
      h(
        "span",
        { class: "story-date" },
        lead ? "Read the story and try the boot simulator →" : fmtDate(post.date),
      ),
    ),
  )
}

const List = ({ fileData, allFiles }) => {
  if (fileData.slug !== "index") return null
  const all = posts(allFiles)
  const lead = all.find((p) => p.slug === featured)
  const rest = all.filter((p) => p.type === "Project" && p !== lead)
  const small = (kind, title) =>
    h(
      "section",
      { class: "shelf" },
      h("h2", null, title),
      all
        .filter((p) => p.type === kind)
        .map((p) => h("a", { href: "./" + p.slug }, p.title, h("span", null, "→"))),
    )
  return h(
    "div",
    { class: "journal" },
    lead && entry(lead, true),
    h(
      "section",
      { id: "projects" },
      h("h2", null, "Project logs"),
      h(
        "div",
        { class: "story-grid" },
        rest.map((p) => entry(p)),
      ),
    ),
    small("Tip", "Quick tips"),
    small("Learning", "Learning archive"),
  )
}
export const PostList = () => List
