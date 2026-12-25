const languageButton = document.getElementById("language");
let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-tr]").forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });

  if (languageButton) {
    languageButton.textContent = language === "en" ? "TR / EN" : "EN / TR";
    languageButton.setAttribute(
      "aria-label",
      language === "en" ? "Switch to Turkish" : "Switch to English"
    );
  }
}

languageButton?.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "tr" : "en");
});

// Reveal sections as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Reading progress at the top of the page.
const progressBar = document.getElementById("scroll-progress-bar");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Highlight the navigation item for the section currently in view.
const navLinks = [...document.querySelectorAll(".main-nav a")];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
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
  }, { rootMargin: "-35% 0px -55% 0px" });

  navSections.forEach((section) => sectionObserver.observe(section));
}
