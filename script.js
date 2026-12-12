
const loader = document.getElementById("loader");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Page loader
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
  }, 400);
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");
  });
});

document.addEventListener("click", event => {
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");
  }
});

// Dynamic year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});
