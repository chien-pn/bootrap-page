(function () {
  const jsFiles = [
    "js/news.js",
    "js/main.js",
    "js/category.js",
    "js/detail.js",
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function loadAllScripts() {
    try {
      for (const file of jsFiles) {
        await loadScript(file);
      }
      console.log("All scripts loaded successfully");
    } catch (error) {
      console.error("Error loading scripts:", error);
    }
  }

  // Load scripts when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAllScripts);
  } else {
    loadAllScripts();
  }
})();
