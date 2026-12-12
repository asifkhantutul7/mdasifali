
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Mobile navigation
if (menuBtn && nav) {

  menuBtn.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close menu after clicking a link
  nav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open navigation");

    });

  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {

    if (
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {

      nav.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open navigation");

    }

  });

}

// Automatic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Active navigation section
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('#nav a[href^="#"]');

if (
  "IntersectionObserver" in window &&
  sections.length &&
  navLinks.length
) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        navLinks.forEach((link) => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );

        });

      }

    });

  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach((section) => {
    observer.observe(section);
  });

}
