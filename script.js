// VIBODHA LAKSHAN — PORTFOLIO INTERACTIONS
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
function closeMenu() {
  navLinks?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open menu");
}
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$(".nav-link").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("click", event => {
  if (navLinks?.classList.contains("open") &&
      !navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

// Theme switcher. The preference is stored only in this browser.
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("vibodha-theme");
if (savedTheme === "light") document.body.classList.add("light");
function updateThemeButton() {
  const light = document.body.classList.contains("light");
  themeToggle.textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("vibodha-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeButton();
});

// Typing text effect
const typingText = $("#typingText");
const roles = ["Computer Networking", "IT Infrastructure", "Web Development", "Problem Solving"];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  if (!typingText) return;
  const current = roles[roleIndex];
  typingText.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 85);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1300);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 42);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 350);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) typeRole();
else typingText.textContent = roles[0];

// Scroll progress and back-to-top
const progress = $("#scrollProgress");
const backTop = $("#backTop");
function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
  backTop?.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Reveal elements when they enter the viewport
const revealItems = $$(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in-view"));
}

// Active navigation link based on visible section
const observedSections = $$(".section-anchor");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach(section => sectionObserver.observe(section));
}

// Project category filters
$$(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    $$(".project-card").forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

// Copy email address
const copyButton = $("#copyEmail");
const copyMessage = $("#copyMessage");
copyButton?.addEventListener("click", async () => {
  const address = "vibodhalakshan2004@gmail.com";
  try {
    await navigator.clipboard.writeText(address);
    copyMessage.textContent = "Email address copied.";
  } catch {
    copyMessage.textContent = `Email: ${address}`;
  }
});

// Contact form creates an email draft; no server or personal data storage.
const contactForm = $("#contactForm");
const formMessage = $("#formMessage");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const message = $("#message").value.trim();
  if (!name || !email || !message) {
    formMessage.textContent = "Please complete all fields.";
    return;
  }
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  formMessage.textContent = "Opening your email application...";
  window.location.href = `mailto:vibodhalakshan2004@gmail.com?subject=${subject}&body=${body}`;
});

// Footer year
$("#year").textContent = new Date().getFullYear();
