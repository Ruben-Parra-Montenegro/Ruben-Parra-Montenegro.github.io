(() => {
  const root = document.documentElement;

  // Theme toggle: follows the system until the visitor picks one.
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const activeTheme = () => root.dataset.theme || (systemDark.matches ? "dark" : "light");

  const syncTheme = () => {
    const next = activeTheme() === "dark" ? "light" : "dark";
    if (themeBtn) themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
    if (themeMeta) themeMeta.setAttribute("content", getComputedStyle(root).getPropertyValue("--paper").trim());
  };

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = activeTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (err) {
        /* storage unavailable: the choice lasts for this page view only */
      }
      syncTheme();
    });
  }
  systemDark.addEventListener("change", syncTheme);
  syncTheme();

  // Mobile menu
  const navBtn = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("site-nav");

  const setNav = (open) => {
    if (!navBtn || !nav) return;
    navBtn.setAttribute("aria-expanded", String(open));
    nav.toggleAttribute("data-open", open);
  };

  if (navBtn && nav) {
    navBtn.addEventListener("click", () => setNav(navBtn.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navBtn.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navBtn.focus();
      }
    });
  }

  // Highlight the section currently in view
  const links = new Map();
  document.querySelectorAll('.nav__list a[href^="#"]').forEach((link) => {
    const section = document.getElementById(link.getAttribute("href").slice(1));
    if (section) links.set(section, link);
  });

  if (links.size && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.removeAttribute("aria-current"));
          links.get(entry.target).setAttribute("aria-current", "location");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach((_, section) => observer.observe(section));
  }
})();
