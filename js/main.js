const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Loader (only exists on the home page)
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("hidden");
  }, prefersReducedMotion ? 0 : 700);
});

// Reveal on scroll
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((element) => observer.observe(element));
} else {
  revealItems.forEach((element) => element.classList.add("active"));
}

// Mobile menu
const mobileToggle = document.getElementById("mobileToggle");
const mobileMenu = document.getElementById("mobileMenu");

function closeMobileMenu() {
  if (!mobileToggle || !mobileMenu) return;
  mobileToggle.classList.remove("active");
  mobileMenu.classList.remove("open");
  mobileToggle.setAttribute("aria-expanded", "false");
  mobileToggle.setAttribute("aria-label", "Ouvrir le menu");
}

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener("click", () => {
    mobileToggle.classList.toggle("active");
    mobileMenu.classList.toggle("open");

    const expanded = mobileToggle.classList.contains("active");
    mobileToggle.setAttribute("aria-expanded", String(expanded));
    mobileToggle.setAttribute("aria-label", expanded ? "Fermer le menu" : "Ouvrir le menu");
  });

  document.querySelectorAll(".mobile-link, .mobile-order-btn").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMobileMenu();
  });
}

// Header shadow on scroll (home page only — the order page header is already styled)
const header = document.getElementById("header");

if (header) {
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
