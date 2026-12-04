# Fotopath Kitchen Dashboard — extracted module

This module is based on the supplied `Pasted text(2).txt` main project.

## Files
- `index.html` — Kitchen Dashboard page markup and `kitchenContent` render target.
- `style.css` — page styles and the dashboard dependencies used by the kitchen cards.
- `script.js` — `renderKitchen()` and `updateOrderById()` logic, with standalone demo data and storage helpers.

## Source features preserved
- Dashboard summary cards: Incoming orders, Preparing, Ready, Completed.
- Preparation queue containing orders in `Placed`, `Confirmed`, `Preparing`, or `Ready` status.
- Order ID, delivery address, created date/time, status, item names and quantities.
- Actions: Accept order, Reject, Mark preparing, Mark ready.
- Updating an order status refreshes the kitchen view and saves the orders in localStorage.

## Main-project integration
The original main page markup is:

`<main id="kitchenPage" class="platform-page" style="display:none">`
with the shared container and `<div id="kitchenContent"></div>` inside it.

The original `showPage(page)` maps `kitchen` to `kitchenPage` and calls `renderKitchen()` when the page is opened.

The original kitchen functions depend on shared app data/helpers:
- `orders`
- `activeOrderId`
- `safeText(value)`
- `escapeAttr(value)`
- `saveOrders()`
- `showMessage(message)`
- `renderDelivery()`
- `renderTracking()`
- `renderHistory()`

In the original project, `updateOrderById()` refreshes Kitchen, Delivery, Tracking and History after a status change. The standalone version refreshes Kitchen and shows a message; the other dashboards are not part of this extracted folder.

## Run
Open `index.html` in a browser. It creates four sample orders with different statuses and stores changes in browser localStorage. Use **Reset demo orders** to restore the samples.

This is a separate demo folder and does not modify the original main HTML file.
