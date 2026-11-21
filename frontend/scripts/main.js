import { initTheme } from "./theme.js";
import { initPalette } from "./palette.js";
import { launch } from "./launch.js";
import { renderDashboard } from "./dashboard.js";
import { renderTasks } from "./tasks.js";
import { renderNotes } from "./notes.js";
import { renderAI } from "./ai.js";
import { renderPayments } from "./payments.js";

const views = {
  dashboard: renderDashboard,
  tasks: renderTasks,
  notes: renderNotes,
  ai: renderAI,
  payments: renderPayments,
  settings: renderSettings,
};

function router(view) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${view}`).classList.add("active");
  document
    .querySelectorAll(".nav-item")
    .forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  views[view]?.(document.getElementById(`view-${view}`));
  history.replaceState(null, "", `#${view}`);
}

document
  .querySelectorAll(".nav-item")
  .forEach((btn) =>
    btn.addEventListener("click", () => router(btn.dataset.view)),
  );

async function boot() {
  initTheme();
  initPalette();
  await launch();
  document.getElementById("app").hidden = false;
  const start = location.hash.replace("#", "") || "dashboard";
  router(start);
}

function renderSettings(root) {
  root.innerHTML = `<h1>Settings</h1><p>Theme, accent, privacy, and preferences live here.</p>`;
}

boot();
