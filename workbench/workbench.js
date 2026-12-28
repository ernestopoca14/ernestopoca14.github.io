{
  const root = document.querySelector(".B")
  let tag = "All projects",
    all = false
  const q = root.querySelector("input"),
    more = root.querySelector("#more"),
    bs = root.querySelectorAll("aside button")
  function draw() {
    let n = 0
    for (let a of root.querySelectorAll("article")) {
      let match =
        (tag === "All projects" || tag === a.dataset.tag) &&
        a.textContent.toLowerCase().includes(q.value.toLowerCase().trim())
      a.hidden = !match || (++n > 6 && !all)
    }
    more.hidden = n <= 6
    more.textContent = all ? "Show fewer ↑" : "Show all " + n + " projects ↓"
    root.querySelector("p").hidden = n > 0
    bs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.tag === tag))
  }
  window.filterArea = (t) => {
    tag = t
    q.value = ""
    all = false
    draw()
  }
  q.oninput = draw
  more.onclick = () => {
    all = !all
    draw()
  }
  draw()
}
{
  const root = document.querySelector(".C")
  const bs = root.querySelectorAll("button")
  bs.forEach(
    (b) =>
      (b.onclick = () => {
        let a = parseInt(b.textContent),
          r = (a * Math.PI) / 180,
          x = Math.sin(r),
          y = Math.cos(r)
        bs.forEach((t) => t.setAttribute("aria-pressed", b === t))
        root
          .querySelector("#tile")
          .setAttribute(
            "d",
            "M34 160V123L" +
              (54 + 121 * x) +
              " " +
              (123 - 121 * y) +
              "l9 16 " +
              (a === 70 ? "q-12 16 -26 6" : "") +
              " L74 144V160Z",
          )
        root
          .querySelector("#arc")
          .setAttribute("d", "M54 91A32 32 0 0 1 " + (54 + 32 * x) + " " + (123 - 32 * y))
        root.querySelector("#angle").textContent = b.textContent
        root.querySelector("output").textContent =
          a === 70 ? "Droop along the edge" : "Clean without supports"
      }),
  )
  bs[2].click()
}

const $ = (s) => document.querySelector(s)
// The custom blog domain has a sibling library. Pages visitors get the archive.
if (location.hostname.startsWith("blog.")) {
  const library = document.querySelector("#library")
  library.href = "https://lib." + location.hostname.slice(5) + "/"
}
const nodes = [...document.querySelectorAll(".map button")]
const slugs = ["homelab", "making", "security", "learning", "tips"]
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches
let previous = null
function enter(btn, box) {
  const icon = btn.querySelector("svg")
  const x = box.left + box.width / 2,
    y = box.top + box.height / 2
  const overlay = document.createElement("div")
  overlay.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:10;background:#0b2b2e"
  const ghost = icon.cloneNode(true)
  ghost.style.cssText =
    "position:absolute;left:" +
    box.left +
    "px;top:" +
    box.top +
    "px;width:" +
    box.width +
    "px;--c:" +
    btn.style.getPropertyValue("--c")
  overlay.append(ghost)
  document.body.append(overlay)
  const at = " at " + x + "px " + y + "px)"
  const clip = (r) => "circle(" + r + "px" + at
  const opts = { duration: 640, easing: "cubic-bezier(.65,0,.18,1)", fill: "forwards" }
  overlay.animate(
    [
      { clipPath: clip(box.width * 0.64), background: btn.style.getPropertyValue("--c") },
      { clipPath: clip(Math.hypot(innerWidth, innerHeight)), background: "#0b2b2e" },
    ],
    opts,
  )
  const target = $("#emblem svg").getBoundingClientRect()
  ghost.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.55) rotate(-9deg)", offset: 0.35 },
      {
        transform:
          "translate(" +
          (target.left + target.width / 2 - x) +
          "px," +
          (target.top + target.height / 2 - y) +
          "px) scale(" +
          target.width / box.width +
          ")",
      },
    ],
    opts,
  )
  overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
    delay: 480,
    duration: 220,
    fill: "forwards",
  }).onfinish = () => overlay.remove()
  document.querySelectorAll("article:not([hidden])").forEach((el, i) =>
    el.animate(
      [
        { opacity: 0, transform: "translateY(30px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 370, delay: 520 + i * 65, easing: "ease-out", fill: "backwards" },
    ),
  )
}
// the button's own text, without the post count under it
const label = (n) =>
  [...n.childNodes]
    .map((c) => (c.nodeType === 3 ? c.data : ""))
    .join("")
    .trim()
nodes.forEach((btn, i) => (btn.onclick = () => (location.hash = slugs[i])))
document.querySelectorAll(".work aside button").forEach(
  (b) =>
    (b.onclick = () => {
      const i = nodes.findIndex((n) => label(n) === b.dataset.tag)
      const hash = "#" + (slugs[i] || "projects")
      if (location.hash === hash) filterArea(b.dataset.tag)
      else location.hash = hash
    }),
)
function show() {
  const key = location.hash.slice(1),
    btn = nodes[slugs.indexOf(key)]
  const reading = ["experiment", "read"].includes(key)
  const inside = !!btn || key === "projects"
  const animate = previous === "home" && btn && !reduced() && !!btn.animate
  if (animate) {
    const old = document.createElement("div")
    old.setAttribute("inert", "")
    old.style.cssText =
      "position:fixed;inset:0;display:flex;flex-direction:column;background:#0b2b2e;pointer-events:none;z-index:9"
    old.innerHTML = $("header").outerHTML + $(".A").outerHTML
    old.lastChild.style.display = "flex"
    document.body.append(old)
    old.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 160,
      delay: 410,
      fill: "forwards",
    }).onfinish = () => old.remove()
  }
  const rect = animate && btn.querySelector("svg").getBoundingClientRect()
  document.body.classList.toggle("articleMode", reading)
  document.body.classList.toggle("inside", inside)
  document.body.classList.toggle("in-area", !!btn) // inside one area: no tabs for the others, "All areas" goes back
  window.scrollTo(0, 0)
  if (inside) {
    const title = btn ? label(btn) : "All projects"
    filterArea(title)
    $(".heading h1").textContent = title
    $("#emblem").innerHTML = btn ? btn.querySelector("svg").outerHTML : ""
    $("#emblem").style.setProperty("--c", btn ? btn.style.getPropertyValue("--c") : "#005c56")
    $(".heading h1").focus({ preventScroll: true })
    if (animate) enter(btn, rect)
  } else if (reading) {
    if (key === "read") $("#read").scrollIntoView()
  } else if (previous && previous !== "home") {
    const last = nodes[slugs.indexOf(previous)]
    if (last) last.focus({ preventScroll: true })
    if (!reduced() && $(".map").animate)
      $(".map").animate(
        [
          { opacity: 0, transform: "scale(1.12)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 380, easing: "ease-out" },
      )
  }
  previous = reading || inside ? key : "home"
  document.title =
    "Ernesto’s notes · " +
    (reading
      ? "Ten tiles and a calibration card"
      : inside
        ? $(".heading h1").textContent
        : "Explore")
}
addEventListener("hashchange", show)
show()
