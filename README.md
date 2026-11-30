# Youmecha website — free launch kit

A responsive static storefront for Youmecha. It includes a product catalogue, cart,  order flow, and a placeholder for a future secure Razorpay integration.

## Files
- `index.html` — website content
- `styles.css` — responsive visual design
- `script.js` — store settings, cart,  and payment-link behaviour

## Before publishing: edit your store settings
Open `script.js` and update the `STORE` object:

1. `whatsappNumber`: your  number with country code, digits only. Example: `919876543210`.
2. Product `price` values: replace `null` with your actual selling prices, e.g. `899` (do not use these example values without deciding your price).
3. `instagramUrl`: your actual Instagram profile URL.
4. `razorpayPaymentLink`: paste a live Razorpay Payment Link URL after creating one in your Razorpay merchant account. Leave blank until then.

The website cart totals the selected products and the  order message includes the subtotal. Shipping and final amount should be confirmed with the customer. A single generic Razorpay Payment Link does not dynamically calculate a cart total; create payment links/invoices for the correct amount or add a secure server-side checkout integration later.

## Preview on your computer
- Unzip the folder.
- Double-click `index.html` to open it in a browser.
- For the best test, use a local static server or upload the folder to Netlify.

## Publish free with Netlify Drop
1. Open https://app.netlify.com/drop
2. Sign in or create a free Netlify account.
3. Drag the **unzipped folder containing `index.html`, `styles.css`, and `script.js`** onto the drop area.
4. Netlify publishes the site and gives you a public `*.netlify.app` address.
5. Open the public address on your phone and test the links, cart and  checkout.
6. To update the site, edit the files and drag the updated folder to Netlify Drop again (or connect a Git repository for continuous deployment).

Netlify's free-plan limits and terms can change. A free hosting subdomain is included; a custom domain is optional and normally costs money.

## Online payment notes
-  ordering works once your number is configured.
- For online payments, create a Razorpay Payment Link in your merchant dashboard and add its URL to `razorpayPaymentLink`.
- For a cart with multiple products and quantities, a fixed Payment Link may not match the cart total. Confirm the amount with the buyer and create a matching payment link/invoice, or later integrate a server-side checkout. Never put secret API keys in `script.js` or any browser code.
- Payment gateway onboarding, KYC, transaction fees and settlement terms are controlled by the provider and are not guaranteed to be free.

## Important launch checks
- Replace all placeholder product prices, contact details and Instagram URL.
- Confirm product origin, grade, ingredients, net quantity, preparation and storage claims against your supplier documentation.
- Add your FSSAI licence/registration details and all legally required label/product information where applicable.
- Add shipping, returns/refund, privacy, terms and contact information appropriate to your business.
- Test checkout on mobile before sharing widely.

Customer support: youmeandcha@gmail.com | +91 93254 03544 | Monday–Saturday, 10 AM–6 PM.


## Play Lab recipes
The Play Lab includes Classic Iced Matcha, Warm Matcha (with a gas-stove milk-warming step), Strawberry Matcha, Mango Matcha, Diet Coke Matcha, and Tiramisu Hot Chocolate. Recipe quantities are suggested starting points; adjust to taste and follow safe kitchen practices. The stove interaction is a visual learning step, not a substitute for adult supervision or safe cooking practices.


## Latest Play Lab and design update
- Temperature feature uses a smaller editorial serif heading, Youmecha bottle-green/cream/cherry palette, and the Hindi line: घास जैसा लगता है? गलत बना है.
- Strawberry Matcha now has a playable prep sequence: add four whole strawberries to the blender, optionally add sweetener, blend into puree, pour the puree into the glass, then finish the layered drink.
