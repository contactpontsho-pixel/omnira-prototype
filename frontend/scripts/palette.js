const COMMANDS = [
  { label: "Go to Dashboard", run: () => (location.hash = "#dashboard") },
  { label: "Go to Tasks", run: () => (location.hash = "#tasks") },
  { label: "Go to Notes", run: () => (location.hash = "#notes") },
  { label: "Go to AI Assistant", run: () => (location.hash = "#ai") },
  { label: "Go to Payments", run: () => (location.hash = "#payments") },
  {
    label: "Toggle Theme",
    run: () => document.getElementById("theme-toggle").click(),
  },
];

export function initPalette() {
  const palette = document.getElementById("palette");
  const input = document.getElementById("palette-input");
  const results = document.getElementById("palette-results");

  const open = () => {
    palette.hidden = false;
    input.value = "";
    render("");
    input.focus();
  };
  const close = () => {
    palette.hidden = true;
  };

  document.getElementById("cmd-k").addEventListener("click", open);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      open();
    }
    if (e.key === "Escape") close();
  });

  function render(q) {
    const list = COMMANDS.filter((c) =>
      c.label.toLowerCase().includes(q.toLowerCase()),
    );
    results.innerHTML = list
      .map((c, i) => `<li class="palette-item" data-i="${i}">${c.label}</li>`)
      .join("");
    results.querySelectorAll(".palette-item").forEach((li) => {
      li.addEventListener("click", () => {
        list[li.dataset.i].run();
        close();
      });
    });
  }
  input.addEventListener("input", () => render(input.value));
}
