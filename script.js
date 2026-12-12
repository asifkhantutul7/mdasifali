
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Mobile menu
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  nav.classList.toggle("open");
});

// Close menu after clicking a link
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    nav.classList.remove("open");
  });
});

// Close menu when clicking outside
document.addEventListener("click", event => {
  if (
    !nav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    menuToggle.classList.remove("active");
    nav.classList.remove("open");
  }
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();
