import { api } from "./api.js";

export async function renderTasks(root) {
  root.innerHTML = `
    <h1>Tasks</h1>
    <form id="task-form" class="row">
      <input id="task-title" class="input" placeholder="New task…" required />
      <button class="btn primary" type="submit">Add</button>
    </form>
    <ul id="task-list" class="list"></ul>`;

  const list = document.getElementById("task-list");
  const refresh = async () => {
    const tasks = await api("/tasks");
    list.innerHTML = tasks
      .map(
        (t) => `
      <li class="task ${t.done ? "done" : ""}" data-id="${t.id}">
        <button class="checkbox ${t.done ? "checked" : ""}" aria-label="Toggle"></button>
        <span class="task-title">${escapeHtml(t.title)}</span>
        <button class="btn danger btn-sm" aria-label="Delete">✕</button>
      </li>`,
      )
      .join("");
    list.querySelectorAll(".task").forEach((li) => {
      const id = li.dataset.id;
      li.querySelector(".checkbox").onclick = async () => {
        await api(`/tasks/${id}/toggle`, { method: "POST" });
        refresh();
      };
      li.querySelector(".danger").onclick = async () => {
        await api(`/tasks/${id}`, { method: "DELETE" });
        refresh();
      };
    });
  };

  document.getElementById("task-form").onsubmit = async (e) => {
    e.preventDefault();
    const input = document.getElementById("task-title");
    await api("/tasks", { method: "POST", body: { title: input.value } });
    input.value = "";
    refresh();
  };

  refresh();
}

function escapeHtml(s) {
  return s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
}
