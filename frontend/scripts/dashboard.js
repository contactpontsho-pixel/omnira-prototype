import { api } from "./api.js";
import { stagger } from "./motion.js";

export async function renderDashboard(root) {
  root.innerHTML = `
    <h1>Good day 👋</h1>
    <p class="muted">Your work, connected in one place.</p>
    <div class="grid">
      <div class="card" id="dash-tasks"><h3>Tasks</h3><div class="skeleton" style="width:60%"></div></div>
      <div class="card" id="dash-notes"><h3>Notes</h3><div class="skeleton" style="width:80%"></div></div>
      <div class="card" id="dash-ai"><h3>AI Assistant</h3><div class="skeleton" style="width:70%"></div></div>
      <div class="card" id="dash-pay"><h3>Payments</h3><div class="skeleton" style="width:50%"></div></div>
    </div>`;

  try {
    const [tasks, notes] = await Promise.all([api("/tasks"), api("/notes")]);
    document.getElementById("dash-tasks").innerHTML =
      `<h3>Tasks</h3><p>${tasks.filter((t) => !t.done).length} open · ${tasks.filter((t) => t.done).length} done</p>`;
    document.getElementById("dash-notes").innerHTML =
      `<h3>Notes</h3><p>${notes.length} notes saved</p>`;
    document.getElementById("dash-ai").innerHTML =
      `<h3>AI Assistant</h3><button class="btn primary" onclick="location.hash='#ai'">Ask OMNIRA</button>`;
    document.getElementById("dash-pay").innerHTML =
      `<h3>Payments</h3><button class="btn" onclick="location.hash='#payments'">Open Payments</button>`;
    stagger(document.querySelectorAll(".card"));
  } catch (e) {
    root.innerHTML += `<p class="muted">Backend not running. Start it with <code>python backend/app.py</code>.</p>`;
  }
}
