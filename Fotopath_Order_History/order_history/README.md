# Fotopath Order History — extracted module

This folder separates the Order History page from the supplied Fotopath main code.

## Files
- `index.html` — the Order History page container (`historyPage`) and `historyContent` mount point.
- `style.css` — Order History card styles and the shared page styles it needs.
- `script.js` — `renderHistory()`, `reorder()` and `cancelOrder()`, plus small demo dependencies.

## Features present in the supplied main code
- Past orders with order ID and date/time.
- Item names and quantities.
- Order total.
- Status badge: active status, delivered, or cancelled.
- Reorder button.
- Cancel button only when the order is not cancelled and its status is exactly `Placed`.
- Track button, which selects the order and opens the tracking page in the original app.

## Important integration notes
The original page markup in the main project is:

`<main id="historyPage" class="platform-page" style="display:none"> ... <div id="historyContent"></div> ... </main>`

The original `showPage(page)` function maps `history` to `historyPage` and calls `renderHistory()` when that page is opened.

The original JavaScript functions rely on shared app values/helpers:
- `orders` — array of order objects with `id`, `createdAt`, `items`, `total`, `status`, and `cancelled`.
- `activeOrderId`
- `cart`
- `safeText(value)`
- `money(value)`
- `saveOrders()`
- `persist()`
- `showPage(page)`
- `showMessage(message)`

In the main project, the Track button uses:
`activeOrderId='ORDER_ID'; saveOrders(); showPage('tracking')`

In this standalone demo, Track selects the order and displays its status because the full tracking page is not part of this extracted module. Reorder shows a cart preview rather than navigating to the full app cart.

## Run
Open `index.html` in a browser. The page seeds three sample orders (delivered, placed, and cancelled) and saves changes in browser `localStorage`. Use **Reset demo orders** to restore the samples.

The extracted demo is separate; it does not modify your original `home` HTML file.
