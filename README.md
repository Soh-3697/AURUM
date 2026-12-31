# AURUM — Accessories & Events Demo Store

A responsive black-and-gold storefront built with HTML, CSS and vanilla JavaScript.

## Run locally in VS Code
1. Extract the ZIP.
2. Open the `aurum_events_store` folder in Visual Studio Code.
3. Install the **Live Server** extension (Ritwick Dey).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser. No Python, Node.js, database, or build step is required.

## Included functionality
- Responsive landing page and mobile navigation
- Product catalogue with category filters and price sorting
- Live product search
- Add to bag, quantity controls, remove items and persistent cart
- Demo checkout form that creates a local sample order
- Newsletter form with local demo subscription storage
- Toast notifications and Escape-key modal closing

## Demo checkout and data
This is a front-end demonstration. Checkout does **not** charge a card, send an order to a server, or collect payment. Cart, sample orders and newsletter entries are stored in the browser's `localStorage`. Clear the site's browser storage to reset the demo.

## Customisation
- Edit product names, prices, categories and image URLs in `js/app.js`.
- Adjust theme colours and layout in `css/styles.css`.
- Replace the sample contact email in `index.html`.

Product photography is loaded from Unsplash, and the font files are loaded from Google Fonts, so those visual assets require an internet connection.
