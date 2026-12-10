/* ==========================================================
   Script commun : en-tête, pied de page, thème, animations
   Pour modifier le menu ou tes liens, change seulement SITE ci-dessous.
   ========================================================== */

const SITE = {
  nom: "Kaili'i Lucchini--Pierry",
  initiales: "KLP",
  email: "kailiip2702@hotmail.com",
  linkedin: "https://www.linkedin.com/in/ton-profil",  // À COMPLÉTER
  github: "https://github.com/ton-pseudo",     // À COMPLÉTER
  pages: [
    { href: "index.html",       label: "Accueil" },
    { href: "formation.html",   label: "Formation" },
    { href: "projets.html",     label: "Projets" },
    { href: "competences.html", label: "Compétences" },
    { href: "ccf.html",         label: "Ressources CCF" },
    { href: "contact.html",     label: "Contact" },
  ],
};

/* ---------- En-tête ---------- */
function buildHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const current = location.pathname.split("/").pop() || "index.html";
  const links = SITE.pages.map(p =>
    `<li><a href="${p.href}" class="${p.href === current ? "active" : ""}">${p.label}</a></li>`
  ).join("");
  el.className = "site-header";
  el.innerHTML = `
    <nav class="container nav" aria-label="Navigation principale">
      <a href="index.html" class="logo">${SITE.initiales}<span>.</span></a>
      <ul class="nav-links" id="nav-links">${links}
        <li><button class="icon-btn" id="theme-toggle" aria-label="Changer de thème" title="Thème clair / sombre">🌙</button></li>
      </ul>
      <button class="icon-btn burger" id="burger" aria-label="Ouvrir le menu">☰</button>
    </nav>`;
  document.getElementById("burger").addEventListener("click", () =>
    document.getElementById("nav-links").classList.toggle("open"));
}

/* ---------- Pied de page ---------- */
function buildFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
    <div class="container footer-inner">
      <span>© ${new Date().getFullYear()} ${SITE.nom} · Étudiant en BTS SIO</span>
      <div class="socials">
        <a href="mailto:${SITE.email}">Email</a>
        <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>`;
}

/* ---------- Thème clair / sombre ---------- */
function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const sync = () => btn.textContent = document.documentElement.dataset.theme === "light" ? "🌙" : "☀️";
  sync();
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    sync();
  });
}

/* ---------- Apparition au défilement + barres de compétences ---------- */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll(".bar > div[data-level]").forEach(b => b.style.width = b.dataset.level + "%");
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

/* ---------- Texte qui s'écrit tout seul (accueil) ---------- */
function initTyped() {
  const el = document.querySelector(".typed");
  if (!el) return;
  const words = JSON.parse(el.dataset.words || "[]");
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w] || "";
    el.textContent = word.slice(0, c);
    if (!del && c < word.length) c++;
    else if (del && c > 0) c--;
    else if (!del) { del = true; return setTimeout(tick, 1600); }
    else { del = false; w = (w + 1) % words.length; }
    setTimeout(tick, del ? 40 : 85);
  })();
}

/* ---------- Remplit les liens de contact marqués data-site ---------- */
function fillSiteLinks() {
  document.querySelectorAll("[data-site]").forEach(el => {
    const key = el.dataset.site;
    if (!SITE[key]) return;
    if (el.tagName === "A") el.href = key === "email" ? `mailto:${SITE[key]}` : SITE[key];
    if (el.dataset.showText !== undefined) el.textContent = SITE[key].replace(/^https?:\/\/(www\.)?/, "");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
  initTheme();
  initReveal();
  initTyped();
  fillSiteLinks();
});
