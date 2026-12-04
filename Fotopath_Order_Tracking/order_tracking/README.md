# Fotopath Order Tracking (extracted)

## Files
- `index.html` — tracking page structure
- `style.css` — tracking page and timeline styles
- `script.js` — order status rendering, persistence and demo controls

## Run
Open `index.html` in a browser. The page starts with a sample order at the
`Preparing` stage. Use the status buttons to test each stage. Data is saved
in browser `localStorage`.

## Connecting it back to the main Fotopath project
The original project uses these shared values/functions:
- `orders`
- `activeOrderId`
- `saveOrders()`
- `currentOrder()`
- `statusIndex()`
- `money()`
- `safeText()`
- `renderTracking()`
- `advanceOrder(status)`

The original tracking page markup is the `<main id="trackingPage">...</main>`
section in the main HTML. Its JavaScript renderer expects the shared order
array and helper functions from the main app. Its styles are the tracking
rules (`.timeline`, `.timeline-step`, `.timeline-dot`) plus shared platform
rules (`.platform-page`, `.platform-shell`, `.platform-head`, `.panel-grid`,
`.panel-card`, `.data-row`, `.status-pill`, `.platform-actions`,
`.platform-btn`, `.tagline`).

This extracted folder is a standalone test version; it does not modify the
original main project.
