import { api } from "./api.js";

export async function renderAI(root) {
  root.innerHTML = `
    <h1>AI Assistant</h1>
    <div id="chat" class="chat"></div>
    <form id="chat-form" class="row">
      <input id="chat-input" class="input" placeholder="Ask OMNIRA anything…" />
      <button class="btn primary" type="submit">Send</button>
    </form>`;

  const chat = document.getElementById("chat");
  const add = (role, text) => {
    const el = document.createElement("div");
    el.className = `chat-msg ${role}`;
    el.textContent = text;
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
    return el;
  };

  document.getElementById("chat-form").onsubmit = async (e) => {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const text = input.value.trim();
    if (!text) return;
    add("user", text);
    input.value = "";
    const thinking = add("ai", "");
    thinking.classList.add("thinking");
    try {
      const { reply, provider } = await api("/ai/chat", {
        method: "POST",
        body: { message: text },
      });
      thinking.classList.remove("thinking");
      thinking.textContent = reply + `\n\n— ${provider}`;
    } catch {
      thinking.classList.remove("thinking");
      thinking.textContent = "AI backend unavailable.";
    }
  };
}
