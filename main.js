// Simple language toggle shared across all pages
(function () {
  const LANG_KEY = "tmfpcl_lang";

  function applyLang(lang) {
    const root = document.documentElement;
    if (lang === "ta") {
      root.classList.add("lang-ta");
    } else {
      root.classList.remove("lang-ta");
      lang = "en";
    }
    const toggleLabel = document.querySelector("[data-lang-toggle-label]");
    if (toggleLabel) {
      toggleLabel.textContent = lang === "en" ? "தமிழ்" : "English";
    }
  }

  function getInitialLang() {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "ta") return stored;
    // Default to Tamil for Tamil Nadu users can be changed to en if desired
    return "en";
  }

  document.addEventListener("DOMContentLoaded", function () {
    let currentLang = getInitialLang();
    applyLang(currentLang);

    const toggleBtn = document.querySelector("[data-lang-toggle]");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        currentLang = currentLang === "en" ? "ta" : "en";
        window.localStorage.setItem(LANG_KEY, currentLang);
        applyLang(currentLang);
      });
    }
  });
})();

