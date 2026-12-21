import { h } from "preact"
import { AREA_NAME, postInfo, isPost, ill } from "../site-shell/shared.js"

const Cover = ({ fileData }) => {
  if (!isPost(fileData)) return null
  const post = postInfo(fileData)
  return h(
    "div",
    { class: "journal-heading area-" + post.area },
    h(
      "span",
      { class: "kicker" },
      { Project: "Project log", Tip: "Quick tip", Learning: "Learning archive" }[post.type],
      " / ",
      AREA_NAME[post.area],
    ),
    h("span", {
      class: "mini-art",
      "aria-hidden": "true",
      dangerouslySetInnerHTML: {
        __html: ill(post.slug === "posts/failed-drive-backups" ? "drive" : post.drawing),
      },
    }),
  )
}
export const PageCover = () => Cover
