import { api } from "./api.js";

export async function renderNotes(root) {
  root.innerHTML = `
    <h1>Notes</h1>
    <form id="note-form">
      <input id="note-title" class="input" placeholder="Title" />
      <textarea id="note-body" class="textarea" rows="6" placeholder="Write…"></textarea>
      <div class="row"><button class="btn primary" type="submit">Save note</button></div>
    </form>
    <ul id="note-list" class="list"></ul>`;

  const list = document.getElementById("note-list");
  const refresh = async () => {
    const notes = await api("/notes");
    list.innerHTML = notes
      .map(
        (n) => `
      <li class="card note" data-id="${n.id}">
        <h3>${esc(n.title || "Untitled")}</h3>
        <p class="muted">${esc(n.body).slice(0, 120)}</p>
      </li>`,
      )
      .join("");
  };

  document.getElementById("note-form").onsubmit = async (e) => {
    e.preventDefault();
    const title = document.getElementById("note-title").value;
    const body = document.getElementById("note-body").value;
    if (!body.trim()) return;
    await api("/notes", { method: "POST", body: { title, body } });
    document.getElementById("note-form").reset();
    refresh();
  };

  refresh();
}

function esc(s) {
  return (s || "").replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
}
