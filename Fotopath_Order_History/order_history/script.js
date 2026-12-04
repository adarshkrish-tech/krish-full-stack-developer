// Fotopath Order History — standalone extraction
// The renderHistory(), reorder() and cancelOrder() functions below follow
// the functions in the supplied main project. The remaining code supplies
// small demo dependencies so this extracted folder can run independently.

let orders = JSON.parse(localStorage.getItem("fotopathOrders") || "null");
let activeOrderId = localStorage.getItem("fotopathActiveOrder") || "";
let cart = JSON.parse(localStorage.getItem("fotopathCart") || "[]");

const DEMO_ORDERS = [
  {
    id: "FP-20261204-001",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Paneer Butter Masala", qty: 1 }, { name: "Butter Naan", qty: 2 }],
    total: 428,
    status: "Delivered",
    cancelled: false
  },
  {
    id: "FP-20261204-002",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Chicken Biriyani", qty: 1 }, { name: "Fresh Lime", qty: 1 }],
    total: 265,
    status: "Placed",
    cancelled: false
  },
  {
    id: "FP-20261204-003",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Veg Fried Rice", qty: 1 }],
    total: 190,
    status: "Cancelled",
    cancelled: true
  }
];

if (!Array.isArray(orders) || orders.length === 0) {
  orders = DEMO_ORDERS.map(order => ({ ...order, items: order.items.map(item => ({ ...item })) }));
  saveOrders();
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(value) {
  return "₹" + Number(value || 0).toFixed(2);
}

function saveOrders() {
  localStorage.setItem("fotopathOrders", JSON.stringify(orders));
  localStorage.setItem("fotopathActiveOrder", activeOrderId || "");
}

function persist() {
  localStorage.setItem("fotopathCart", JSON.stringify(cart));
}

// Extracted from the main project.
function renderHistory() {
  const box = document.getElementById("historyContent");
  if (!box) return;

  if (!orders.length) {
    box.innerHTML = '<div class="empty-state"><h3>No past orders</h3><p>Your completed orders will appear here.</p></div>';
    return;
  }

  box.innerHTML = orders.map(o => `
    <div class="order-card">
      <div class="order-card-head">
        <div>
          <h4>${safeText(o.id)}</h4>
          <div class="muted">${safeText(o.createdAt)}</div>
        </div>
        <span class="status-pill ${o.cancelled ? "red" : o.status === "Delivered" ? "green" : "blue"}">
          ${o.cancelled ? "Cancelled" : safeText(o.status)}
        </span>
      </div>
      <div class="order-items">${o.items.map(i => safeText(i.name) + " × " + i.qty).join(" · ")}</div>
      <div class="data-row"><span>Total</span><strong>${money(o.total)}</strong></div>
      <div class="platform-actions" style="margin-top:10px">
        <button class="platform-btn" onclick="reorder('${safeText(o.id)}')">Reorder</button>
        ${!o.cancelled && o.status === "Placed" ? `<button class="platform-btn secondary" onclick="cancelOrder('${safeText(o.id)}')">Cancel</button>` : ""}
        <button class="platform-btn secondary" onclick="trackOrder('${safeText(o.id)}')">Track</button>
      </div>
    </div>
  `).join("");
}

// Extracted from the main project; the demo displays the cart preview
// instead of navigating to the full project's cart page.
function reorder(id) {
  const o = orders.find(x => x.id === id);
  if (!o) return;
  cart = o.items.map(x => ({ ...x }));
  persist();
  showCartPreview();
  showMessage("Items added to cart for reorder");
}

// Extracted from the main project.
function cancelOrder(id) {
  const o = orders.find(x => x.id === id);
  if (!o) return;
  o.cancelled = true;
  o.status = "Cancelled";
  saveOrders();
  renderHistory();
  showMessage("Order cancelled");
}

function trackOrder(id) {
  activeOrderId = id;
  saveOrders();
  const order = orders.find(item => item.id === id);
  showMessage(order ? "Selected order: " + order.id + " (" + order.status + ")" : "Order not found");
}

function showCartPreview() {
  const panel = document.getElementById("demoCart");
  const content = document.getElementById("demoCartContent");
  if (!panel || !content) return;
  panel.hidden = false;
  content.innerHTML = cart.map(item =>
    `<div class="data-row"><span>${safeText(item.name)}</span><strong>Qty: ${Number(item.qty) || 0}</strong></div>`
  ).join("");
}

function showMessage(message) {
  const output = document.getElementById("demoMessage");
  if (output) output.textContent = message;
}

function resetDemoOrders() {
  orders = DEMO_ORDERS.map(order => ({ ...order, items: order.items.map(item => ({ ...item })) }));
  activeOrderId = "";
  cart = [];
  saveOrders();
  persist();
  document.getElementById("demoCart").hidden = true;
  showMessage("Demo orders restored");
  renderHistory();
}

renderHistory();
