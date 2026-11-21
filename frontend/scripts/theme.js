const ACCENTS = ["orange", "red", "violet"];

export function initTheme() {
  const saved = localStorage.getItem("omnira:theme") || "system";
  applyTheme(saved);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const order = ["dark", "light", "system"];
    const current = localStorage.getItem("omnira:theme") || "system";
    const next = order[(order.indexOf(current) + 1) % order.length];
    applyTheme(next);
    localStorage.setItem("omnira:theme", next);
  });

  document.getElementById("accent-toggle").addEventListener("click", () => {
    const current = document.documentElement.dataset.accent || "orange";
    const next = ACCENTS[(ACCENTS.indexOf(current) + 1) % ACCENTS.length];
    document.documentElement.dataset.accent = next;
    localStorage.setItem("omnira:accent", next);
  });

  const savedAccent = localStorage.getItem("omnira:accent");
  if (savedAccent) document.documentElement.dataset.accent = savedAccent;

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if ((localStorage.getItem("omnira:theme") || "system") === "system")
        applyTheme("system");
    });
}

function applyTheme(mode) {
  const resolved =
    mode === "system"
      ? matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;
  document.documentElement.dataset.theme = resolved;
}
