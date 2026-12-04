// Fotopath Order Tracking — standalone extracted functionality
const ORDER_STAGES = [
  "Placed", "Confirmed", "Preparing", "Ready",
  "Out for Delivery", "Delivered"
];

const DEMO_ORDER = {
  id: "FP-20261204",
  createdAt: new Date().toLocaleString("en-IN"),
  address: "Your delivery address, Kochi",
  payment: "Cash on Delivery",
  total: 547,
  status: "Preparing",
  cancelled: false
};

let orders = JSON.parse(localStorage.getItem("fotopathOrders") || "null");
let activeOrderId = localStorage.getItem("fotopathActiveOrder") || "";

if (!Array.isArray(orders) || orders.length === 0) {
  orders = [{ ...DEMO_ORDER }];
  activeOrderId = DEMO_ORDER.id;
  saveOrders();
}

function currentOrder() {
  return orders.find(order => order.id === activeOrderId) || orders[0] || null;
}

function saveOrders() {
  localStorage.setItem("fotopathOrders", JSON.stringify(orders));
  localStorage.setItem("fotopathActiveOrder", activeOrderId || "");
}

function statusIndex(status) {
  return ORDER_STAGES.indexOf(status);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(amount) {
  return "₹" + Number(amount || 0).toFixed(2);
}

function advanceOrder(status) {
  const order = currentOrder();
  if (!order || order.cancelled) return;

  order.status = status;
  saveOrders();
  renderTracking();
}

function renderTracking() {
  const box = document.getElementById("trackingContent");
  if (!box) return;

  const order = currentOrder();

  if (!order) {
    box.innerHTML = `
      <div class="empty-state">
        <h3>No active order</h3>
        <p>Place an order to see tracking here.</p>
      </div>`;
    return;
  }

  if (order.cancelled) {
    box.innerHTML = `
      <div class="empty-state">
        <h3>Order cancelled</h3>
        <p>Order ${escapeHTML(order.id)} has been cancelled.</p>
      </div>`;
    return;
  }

  const index = statusIndex(order.status);

  box.innerHTML = `
    <div class="panel-grid">
      <section class="panel-card">
        <h3>Order ${escapeHTML(order.id)}</h3>
        <p>Placed ${escapeHTML(order.createdAt)} · ${escapeHTML(order.payment)}</p>
        <div class="timeline">
          ${ORDER_STAGES.map((stage, i) => `
            <div class="timeline-step ${i < index ? "done" : ""} ${i === index ? "active" : ""}">
              <div class="timeline-dot">${i < index ? "✓" : i + 1}</div>
              <div>
                <h4>${stage}</h4>
                <p>${i === index ? "Current status" : i < index ? "Completed" : "Waiting for this stage"}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="panel-card">
        <h3>Delivery details</h3>
        <div class="data-row"><span>Address</span><strong>${escapeHTML(order.address)}</strong></div>
        <div class="data-row"><span>Total</span><strong>${money(order.total)}</strong></div>
        <div class="data-row">
          <span>Status</span>
          <span class="status-pill ${order.status === "Delivered" ? "green" : "blue"}">
            ● ${escapeHTML(order.status)}
          </span>
        </div>
        <h3 style="margin-top:22px">Demo status controls</h3>
        <div class="platform-actions">
          ${ORDER_STAGES.map((stage, i) => `
            <button class="platform-btn ${i === index ? "secondary" : ""}"
              onclick="advanceOrder('${stage}')">${stage}</button>
          `).join("")}
        </div>
      </section>
    </div>`;
}

function resetDemoOrder() {
  orders = [{ ...DEMO_ORDER, createdAt: new Date().toLocaleString("en-IN") }];
  activeOrderId = DEMO_ORDER.id;
  saveOrders();
  renderTracking();
}

renderTracking();
