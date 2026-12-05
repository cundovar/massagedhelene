// En-tête, menu mobile et pied de page communs à toutes les pages,
// plus le thème clair / sombre. La page courante est lue sur <body data-page="...">.
(function () {
  const PAGES = [
    { id: "reflexologie", href: "reflexologie-plantaire.html", label: "Réflexologie plantaire" },
    { id: "ayurvedique", href: "massage-ayurvedique.html", label: "Massage ayurvédique" },
    { id: "kobido", href: "kobido.html", label: "Kobido" },
    { id: "entreprise", href: "entreprise.html", label: "Entreprise" },
    { id: "a-propos", href: "a-propos.html", label: "À propos" },
    { id: "contact", href: "contact.html", label: "Contact" },
  ];
  const current = document.body.dataset.page;
  const cur = (p) => (p.id === current ? ' aria-current="page"' : "");
  const logo = `<a class="logo" href="index.html" aria-label="Hélène, retour à l'accueil"><span class="logo__name">Hélène</span><span class="logo__sub">Massages &amp; Ayurveda</span></a>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="nav">
      <div class="nav__inner">
        ${logo}
        <nav class="menu" aria-label="Navigation principale">
          ${PAGES.map((p) => `<a href="${p.href}"${cur(p)}>${p.label}</a>`).join("")}
        </nav>
        <div class="nav__actions">
          <button class="icon-btn" type="button" data-theme-toggle aria-label="Passer en mode sombre">☾</button>
          <a class="btn btn--gold btn--sm" href="contact.html">Réserver</a>
          <button class="burger" type="button" data-menu-open aria-controls="mobile-menu" aria-expanded="false" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="mobile-menu__bar">
        ${logo}
        <button class="mobile-menu__close" type="button" data-menu-close aria-label="Fermer le menu">×</button>
      </div>
      <nav class="mobile-menu__links" aria-label="Navigation mobile">
        ${PAGES.map((p) => `<a href="${p.href}"${cur(p)}>${p.label}</a>`).join("")}
      </nav>
      <div class="gold-rule"></div>
      <div class="mobile-menu__bottom">
        <a class="btn btn--gold" href="contact.html">Réserver</a>
        <p class="mobile-menu__info">06 09 83 19 56 · 17 rue des Boulets, Paris 11e</p>
      </div>
    </div>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="container">
        <div class="footer__top">
          <div class="footer__brand">
            <p class="footer__name">Hélène</p>
            <p class="footer__desc">Réflexologie plantaire, massages ayurvédiques et Kobido à Paris</p>
          </div>
          ${PAGES.slice(0, 3).map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}
          ${PAGES.slice(3).map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}
        </div>
        <p class="footer__copy">© 2026 Hélène Massage · Mentions légales</p>
      </div>
    </footer>`);

  // Thème
  const root = document.documentElement;
  const KEY = "ln-mix-theme";
  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.textContent = theme === "dark" ? "☀" : "☾";
      b.setAttribute("aria-label", theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
    });
  };
  apply(root.dataset.theme || "light");
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (err) { /* stockage indisponible */ }
  });

  // Menu mobile
  const menu = document.getElementById("mobile-menu");
  const opener = document.querySelector("[data-menu-open]");
  const closeBtn = menu.querySelector("[data-menu-close]");
  const open = () => {
    menu.classList.add("is-open");
    opener.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove("is-open");
    opener.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    opener.focus();
  };
  opener.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) close();
  });
})();
