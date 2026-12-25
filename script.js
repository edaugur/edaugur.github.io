const langBtn = document.getElementById("language");
let currentLang = document.documentElement.lang === "tr" ? "tr" : "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en][data-tr]").forEach((el) => {
    el.innerHTML = el.getAttribute(`data-${lang}`);
  });
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "tr" : "en");
  });
}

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
