document.querySelectorAll(".navbar").forEach((navbar) => {
  const navToggle = navbar.querySelector(".nav-toggle");
  const navMenu = navbar.querySelector(".nav-menu");

  if (!navToggle || !navMenu) {
    return;
  }

  const setMenuOpen = (isOpen) => {
    navbar.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  };

  navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
});
