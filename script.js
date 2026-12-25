const languageButton = document.getElementById("language");

let currentLanguage = "en";

if (languageButton) {
  languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "tr" : "en";

    document.querySelectorAll("[data-en]").forEach(element => {
      element.textContent = element.dataset[currentLanguage];
    });

    languageButton.textContent =
      currentLanguage === "en" ? "TR / EN" : "EN / TR";

    document.documentElement.lang = currentLanguage;
  });
}
