const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const intro = document.querySelector<HTMLElement>("#intro")!;
const site = document.querySelector<HTMLElement>("#site")!;
const skip = document.querySelector<HTMLButtonElement>("#skip")!;
function finishIntro() {
  if (intro.hidden) return;
  const restoreFocus = intro.contains(document.activeElement);
  intro.hidden = true;
  site.inert = false;
  if (restoreFocus)
    document
      .querySelector<HTMLElement>(".categories a")
      ?.focus({ preventScroll: true });
  try {
    localStorage.setItem("wafflicious-intro-v1", "seen");
  } catch {
    /* Storage is optional. */
  }
}
let firstVisit = true;
try {
  firstVisit = !localStorage.getItem("wafflicious-intro-v1");
} catch {
  /* Browsing remains available. */
}
if (firstVisit && !reduce.matches && !location.hash) {
  intro.hidden = false;
  site.inert = true;
  skip.addEventListener("click", finishIntro);
  intro.addEventListener("keydown", (e) => {
    if (e.key === "Escape") finishIntro();
    if (e.key === "Tab") {
      e.preventDefault();
      skip.focus();
    }
  });
  skip.focus({ preventScroll: true });
  window.setTimeout(finishIntro, 2150);
}
reduce.addEventListener("change", (e) => {
  if (e.matches) finishIntro();
});
const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>("[data-category]"),
);
const sections = links.map(
  (a) => document.getElementById(a.dataset.category!)!,
);
const nav = document.querySelector<HTMLElement>(".categories")!;
let current = "";
function syncCategory() {
  const threshold = nav.getBoundingClientRect().height + 24;
  const section =
    sections.filter((s) => s.getBoundingClientRect().top <= threshold).at(-1) ??
    sections[0];
  if (section.id === current) return;
  current = section.id;
  for (const link of links) {
    if (link.dataset.category === current) {
      link.setAttribute("aria-current", "location");
      const left =
        link.offsetLeft -
        nav.offsetLeft -
        nav.clientWidth / 2 +
        link.offsetWidth / 2;
      if (nav.scrollWidth > nav.clientWidth)
        nav.scrollTo({ left, behavior: "instant" });
    } else link.removeAttribute("aria-current");
  }
}
let queued = false;
function scheduleSync() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(() => {
      syncCategory();
      queued = false;
    });
  }
}
window.addEventListener("scroll", scheduleSync, { passive: true });
window.addEventListener("resize", scheduleSync);
syncCategory();
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
    },
    { threshold: 0.05 },
  );
  document
    .querySelectorAll(".category-card, .gallery-grid a")
    .forEach((el) => observer.observe(el));
}
