(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-switch");
  const setTheme = mode => {
    root.dataset.theme = mode;
    if (toggle) {
      toggle.innerHTML = mode === "dark" ? "☼ <span>day</span>" : "☾ <span>night</span>";
      toggle.setAttribute("aria-label", mode === "dark" ? "Switch to day theme" : "Switch to night theme");
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#191a1e" : "#ffffff");
  };
  let stored = "dark";
  try { stored = localStorage.getItem("shivali-theme-v2") || "dark"; } catch {}
  setTheme(stored === "light" ? "light" : "dark");
  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("shivali-theme-v2", next); } catch {}
  });
  document.querySelector("#print-cv")?.addEventListener("click", () => window.print());
})();
