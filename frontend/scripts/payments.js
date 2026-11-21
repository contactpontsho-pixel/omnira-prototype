import { api } from "./api.js";

export async function renderPayments(root) {
  root.innerHTML = `
    <h1>Payments</h1>
    <div class="grid">
      <div class="card">
        <h3>Create Invoice</h3>
        <form id="pay-form">
          <input id="pay-to" class="input" placeholder="Recipient" required />
          <input id="pay-amount" class="input" type="number" min="1" step="0.01" placeholder="Amount" required />
          <select id="pay-currency" class="input">
            <option>ZAR</option><option>USD</option><option>EUR</option>
          </select>
          <button class="btn primary" type="submit">Create Invoice</button>
        </form>
      </div>
      <div class="card">
        <h3>Recent</h3>
        <ul id="pay-list" class="list"></ul>
      </div>
    </div>`;

  const list = document.getElementById("pay-list");
  const refresh = async () => {
    const items = await api("/payments");
    list.innerHTML =
      items
        .map(
          (p) => `
      <li class="task">
        <span>${p.recipient} — ${p.currency} ${p.amount.toFixed(2)}</span>
        <span class="badge">${p.status}</span>
      </li>`,
        )
        .join("") || '<li class="muted">No payments yet</li>';
  };

  document.getElementById("pay-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("/payments", {
      method: "POST",
      body: {
        recipient: document.getElementById("pay-to").value,
        amount: parseFloat(document.getElementById("pay-amount").value),
        currency: document.getElementById("pay-currency").value,
      },
    });
    e.target.reset();
    refresh();
  };

  refresh();
}
