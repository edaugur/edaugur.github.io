
const languageButton = document.getElementById("language");

let currentLanguage = "en";

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "tr" : "en";

  document.querySelectorAll("[data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageButton.textContent =
    currentLanguage === "en" ? "TR / EN" : "EN / TR";

  document.documentElement.lang = currentLanguage;
});
const copyEmailBtn = document.getElementById("copy-email");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "edaerplt123@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      const isTr = document.documentElement.lang === "tr";
      copyEmailBtn.textContent = isTr ? "Kopyalandı ✓" : "Copied ✓";
      setTimeout(() => {
        copyEmailBtn.textContent = isTr ? "E-postayı Kopyala" : "Copy Email";
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
