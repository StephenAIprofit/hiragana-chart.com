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

// YouTube facades: load the player only when the visitor clicks play.
document.querySelectorAll(".yt-facade[data-yt]").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?autoplay=1&rel=0";
    f.title = a.getAttribute("aria-label").replace(/^Play video: /, "");
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    f.className = "yt-frame";
    a.replaceWith(f);
    try { if (window.gtag) gtag("event", "video_play", { video_id: a.dataset.yt, page: location.pathname }); } catch (err) {}
    try { if (window.clarity) clarity("event", "video_play"); } catch (err) {}
  });
});
