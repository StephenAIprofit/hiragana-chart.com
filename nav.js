// Only one menu open at a time: opening a menu closes the others.
function closeMenus(except) {
  document.querySelectorAll(".dropdown.open").forEach((el) => {
    if (el === except) return;
    el.classList.remove("open");
    const b = el.querySelector(".nav-btn");
    if (b) b.setAttribute("aria-expanded", "false");
  });
}
document.querySelectorAll(".dropdown").forEach((box) => {
  const btn = box.querySelector(".nav-btn");
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeMenus(box);
    const open = box.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
});
document.addEventListener("click", () => closeMenus(null));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenus(null); });
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav-links");
if (hamburger && nav) {
  hamburger.addEventListener("click", () => nav.classList.toggle("open"));
}
const path = location.pathname;
document.querySelectorAll(".nav-links a").forEach((a) => {
  const href = a.getAttribute("href");
  if (href === path || (path === "/" && href.startsWith("/#"))) {
    if (href === path) a.classList.add("active");
  }
});
