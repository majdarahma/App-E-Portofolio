(() => {
  "use strict";
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector(".theme-icon");
  const themeLabel = themeToggle?.querySelector(".theme-label");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const backToTop = document.getElementById("backToTop");
  const printButton = document.getElementById("printButton");
  const copyrightYear = document.getElementById("copyrightYear");

  // Copyright selalu mengikuti tahun pada perangkat pengunjung.
  if (copyrightYear)
    copyrightYear.textContent = String(new Date().getFullYear());

  // Tema disimpan sekali dan berlaku sama di seluruh halaman.
  const getSavedTheme = () => {
    try {
      return localStorage.getItem("liyana-portfolio-theme");
    } catch {
      return null;
    }
  };
  const setSavedTheme = (theme) => {
    try {
      localStorage.setItem("liyana-portfolio-theme", theme);
    } catch {
      /* Situs tetap berfungsi bila penyimpanan browser tidak tersedia. */
    }
  };
  const initialTheme =
    getSavedTheme() ||
    (window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Aktifkan light mode" : "Aktifkan dark mode",
      );
    }
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    if (themeLabel)
      themeLabel.textContent = isDark ? "Mode terang" : "Mode gelap";
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor)
      themeColor.setAttribute("content", isDark ? "#111b2d" : "#18386f");
  }
  applyTheme(initialTheme);
  themeToggle?.addEventListener("click", () => {
    const nextTheme =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    setSavedTheme(nextTheme);
  });

  // Menandai menu aktif berdasarkan file halaman yang sedang dibuka.
  const currentPage =
    document.body.dataset.page ||
    location.pathname.split("/").pop() ||
    "index.html";
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    const active = link.dataset.page === currentPage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // Navigasi seluler.
  function closeMenu() {
    primaryNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Buka navigasi");
  }
  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Buka navigasi" : "Tutup navigasi",
    );
    primaryNav?.classList.toggle("open", !isOpen);
  });
  primaryNav
    ?.querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Tombol kembali ke atas.
  function updateScrollControls() {
    backToTop?.classList.toggle("visible", window.scrollY > 300);
  }
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();
  backToTop?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
  printButton?.addEventListener("click", () => window.print());
})();
