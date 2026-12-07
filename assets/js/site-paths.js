/* Directory URLs on the web, explicit index files when opened from disk. */
const sitePage = path => {
  const url = new URL(path, document.baseURI);
  if (url.protocol === "file:" && url.pathname.endsWith("/")) url.pathname += "index.html";
  return url.href;
};

if (location.protocol === "file:") {
  document.querySelectorAll('a[href^="./"]').forEach(link => {
    link.href = sitePage(link.getAttribute("href"));
  });
}

const oldSectionPaths = new Map([
  ["#projects", "projects/"], ["#skills", "capabilities/"],
  ["#progress", "journey/"], ["#about", "about/"],
  ["#education-experience", "experience/"], ["#certifications", "certifications/"],
  ["#contact", "contact/"]
]);

const cleanLegacyHash = () => {
  const { pathname, search, hash } = location;
  if (!hash) return;
  const isHome = Boolean(document.getElementById("top"));
  const route = isHome && oldSectionPaths.get(hash);
  if (route) {
    location.replace(sitePage(route + search));
    return;
  }
  // Retain useful skip-link behaviour, but keep the address bar clean.
  if (hash === "#main") document.getElementById("main")?.scrollIntoView();
  if (hash === "#top" || hash === "#projectHero") window.scrollTo({ top: 0 });
  history.replaceState(history.state, "", pathname + search);
};
cleanLegacyHash();
window.addEventListener("hashchange", cleanLegacyHash);

document.querySelectorAll("[data-scroll-top], .skip-link").forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute("data-scroll-top")) {
      event.preventDefault();
      window.scrollTo({ top: 0 });
    } else {
      const main = document.getElementById("main");
      if (!main) return;
      event.preventDefault();
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
      main.scrollIntoView();
    }
  });
});
