// Fotopath Kitchen Dashboard — extracted from the supplied main project.
// Kitchen dashboard rendering and per-order status updates follow the source code.
// Small standalone demo dependencies are included so this folder can run by itself.

let orders = JSON.parse(localStorage.getItem("fotopathOrders") || "null");
let activeOrderId = localStorage.getItem("fotopathActiveOrder") || "";

const DEMO_ORDERS = [
  {
    id: "FP-20261204-001",
    address: "Ponnamveli, Kerala",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Chicken Biriyani", qty: 2 }, { name: "Fresh Lime", qty: 1 }],
    status: "Placed",
    cancelled: false
  },
  {
    id: "FP-20261204-002",
    address: "Thrippunithura, Kerala",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Paneer Butter Masala", qty: 1 }, { name: "Butter Naan", qty: 3 }],
    status: "Preparing",
    cancelled: false
  },
  {
    id: "FP-20261204-003",
    address: "Kochi, Kerala",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Veg Fried Rice", qty: 1 }],
    status: "Ready",
    cancelled: false
  },
  {
    id: "FP-20261204-004",
    address: "Aluva, Kerala",
    createdAt: new Date().toLocaleString("en-IN"),
    items: [{ name: "Ghee Roast", qty: 1 }],
    status: "Delivered",
    cancelled: false
  }
];

if (!Array.isArray(orders) || orders.length === 0) {
  orders = DEMO_ORDERS.map(order => ({
    ...order,
    items: order.items.map(item => ({ ...item }))
  }));
  saveOrders();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttr(value) {
  return escapeHTML(value);
}

function safeText(value) {
  return escapeHTML(value);
}

function saveOrders() {
  localStorage.setItem("fotopathOrders", JSON.stringify(orders));
  localStorage.setItem("fotopathActiveOrder", activeOrderId || "");
}

function showMessage(message) {
  const box = document.getElementById("demoMessage");
  if (box) box.textContent = message;
}

// Updates the selected order and refreshes the kitchen dashboard.
// In the complete Fotopath app, this also refreshes delivery, tracking and history.
function updateOrderById(orderId, nextStatus) {
  const targetOrder = orders.find((o) => o.id === orderId);
  if (!targetOrder) return;

  if (nextStatus === "Cancelled") {
    targetOrder.cancelled = true;
    targetOrder.status = "Cancelled";
    saveOrders();
    renderKitchen();
    showMessage(`Order ${orderId} cancelled`);
    return;
  }

  targetOrder.cancelled = false;
  targetOrder.status = nextStatus;
  activeOrderId = targetOrder.id;
  saveOrders();
  renderKitchen();
  showMessage(`Order ${orderId} updated to ${nextStatus}`);
}

// Extracted renderKitchen() logic from the main Fotopath project.
function renderKitchen() {
  const container = document.getElementById("kitchenContent");
  if (!container) return;

  const incomingCount = orders.filter((o) => !o.cancelled && o.status === "Placed").length;
  const preparingCount = orders.filter((o) => !o.cancelled && o.status === "Preparing").length;
  const readyCount = orders.filter((o) => !o.cancelled && o.status === "Ready").length;
  const deliveredCount = orders.filter((o) => !o.cancelled && o.status === "Delivered").length;

  const queueOrders = orders.filter(
    (o) => !o.cancelled && ["Placed", "Confirmed", "Preparing", "Ready"].includes(o.status)
  );

  container.innerHTML = `
    <div class="platform-grid">
      <div class="stat-card">
        <small>Incoming orders</small>
        <strong>${incomingCount}</strong>
        <span>Needs confirmation</span>
      </div>
      <div class="stat-card">
        <small>Preparing</small>
        <strong>${preparingCount}</strong>
        <span>Kitchen queue</span>
      </div>
      <div class="stat-card">
        <small>Ready</small>
        <strong>${readyCount}</strong>
        <span>Waiting for pickup</span>
      </div>
      <div class="stat-card">
        <small>Completed</small>
        <strong>${deliveredCount}</strong>
        <span>Delivered orders</span>
      </div>
    </div>

    <div class="panel-card">
      <h3>Preparation queue (${queueOrders.length})</h3>
      ${
        queueOrders.length
          ? queueOrders
              .map(
                (order) => `
            <div class="order-card">
              <div class="order-card-head">
                <div>
                  <h4>${safeText(order.id)}</h4>
                  <div class="muted">${safeText(order.address)} · ${safeText(order.createdAt)}</div>
                </div>
                <span class="status-pill">${safeText(order.status)}</span>
              </div>
              <div class="order-items">
                ${order.items.map((item) => `${safeText(item.name)} × ${item.qty}`).join(" · ")}
              </div>
              <div class="platform-actions">
                <button class="platform-btn" onclick="updateOrderById('${escapeAttr(order.id)}', 'Confirmed')">Accept order</button>
                <button class="platform-btn danger" onclick="updateOrderById('${escapeAttr(order.id)}', 'Cancelled')">Reject</button>
                <button class="platform-btn" onclick="updateOrderById('${escapeAttr(order.id)}', 'Preparing')">Mark preparing</button>
                <button class="platform-btn" onclick="updateOrderById('${escapeAttr(order.id)}', 'Ready')">Mark ready</button>
              </div>
            </div>
          `
              )
              .join("")
          : '<div class="empty-state">No active orders in the kitchen queue right now.</div>'
      }
    </div>
  `;
}

function resetDemoOrders() {
  orders = DEMO_ORDERS.map(order => ({
    ...order,
    items: order.items.map(item => ({ ...item }))
  }));
  activeOrderId = "";
  saveOrders();
  showMessage("Demo orders restored");
  renderKitchen();
}

renderKitchen();
