/*
  YOUMECHA STORE SETTINGS
  1) Replace the sample WhatsApp number below with your number, including country code.
  2) Set product prices in INR (numbers only).
  3) Add a Razorpay Payment Link URL if you want the PAY ONLINE button to work.
  4) Add your Instagram profile URL.
*/
const STORE = {
  whatsappNumber: "91XXXXXXXXXX", // Example format: 919876543210
  instagramUrl: "https://www.instagram.com/",
  currency: "INR",
  products: {
    "30g": { name: "THE LITTLE GREEN — Matcha Powder 30g", price: null },
    "50g": { name: "THE DAILY GREEN — Matcha Powder 50g", price: null }
  },
  razorpayPaymentLink: "" // Paste your active Razorpay Payment Link URL here
};

const cart = {};
const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("en-IN", { style:"currency", currency:STORE.currency, maximumFractionDigits:0 }).format(value);
function configuredPrice(id) { return Number.isFinite(STORE.products[id].price) && STORE.products[id].price > 0; }
function toast(message) {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2300);
}
function updatePrices() {
  document.querySelectorAll("[data-price]").forEach(el => {
    const id = el.dataset.price;
    el.textContent = configuredPrice(id) ? money(STORE.products[id].price) : "Price soon";
  });
}
function add(id) {
  if (!configuredPrice(id)) { toast("Add this product's price in script.js first."); return; }
  cart[id] = (cart[id] || 0) + 1; renderCart(); toast("A little green added to your bag ✳");
}
function renderCart() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  $("#cart-count").textContent = ids.reduce((sum,id) => sum + cart[id], 0);
  if (!ids.length) $("#cart-items").innerHTML = '<p class="empty-cart">Your bag is taking a little breather. Add some green? 🍵</p>';
  else $("#cart-items").innerHTML = ids.map(id => {
    const p = STORE.products[id];
    return `<div class="cart-row"><div><strong>${p.name}</strong><small>${money(p.price)} each</small></div><div class="qty-controls"><button data-minus="${id}" aria-label="Remove one">−</button><span>${cart[id]}</span><button data-plus="${id}" aria-label="Add one">＋</button></div></div>`;
  }).join("");
  const total = ids.reduce((sum,id) => sum + STORE.products[id].price * cart[id], 0);
  $("#cart-total").textContent = money(total);
  $("#payment-checkout").href = STORE.razorpayPaymentLink || "#";
  $("#payment-checkout").style.opacity = STORE.razorpayPaymentLink ? "1" : ".45";
  $("#payment-checkout").setAttribute("aria-disabled", STORE.razorpayPaymentLink ? "false" : "true");
}
function openCart() { $("#cart-overlay").classList.add("open"); $("#cart-overlay").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeCart() { $("#cart-overlay").classList.remove("open"); $("#cart-overlay").setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
function orderMessage() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  if (!ids.length) { toast("Your bag is empty."); return null; }
  const lines = ids.map(id => `${STORE.products[id].name} × ${cart[id]} — ${money(STORE.products[id].price * cart[id])}`);
  const total = ids.reduce((sum,id) => sum + STORE.products[id].price * cart[id], 0);
  return `Hi Youmecha! I'd like to place an order:\n${lines.join("\n")}\nSubtotal: ${money(total)}\nPlease confirm shipping charges and payment details.`;
}
function whatsappOrder() {
  const message = orderMessage(); if (!message) return;
  if (!/^\d{10,15}$/.test(STORE.whatsappNumber)) { toast("Add your WhatsApp number in script.js first."); return; }
  window.open(`https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
document.querySelectorAll(".add-to-cart").forEach(btn => btn.addEventListener("click", () => add(btn.dataset.product)));
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#close-cart-backdrop").addEventListener("click", closeCart);
$("#whatsapp-checkout").addEventListener("click", whatsappOrder);
$("#cart-items").addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]");
  if (plus) { cart[plus.dataset.plus]++; renderCart(); }
  if (minus) { cart[minus.dataset.minus]--; renderCart(); }
});
$("#payment-checkout").addEventListener("click", e => {
  if (!STORE.razorpayPaymentLink) { e.preventDefault(); toast("Add your Razorpay Payment Link in script.js first."); }
});
$("#instagram-link").href = STORE.instagramUrl;
$("#whatsapp-footer").addEventListener("click", e => {
  e.preventDefault();
  if (!/^\d{10,15}$/.test(STORE.whatsappNumber)) { toast("Add your WhatsApp number in script.js first."); return; }
  window.open(`https://wa.me/${STORE.whatsappNumber}`, "_blank", "noopener");
});
$("#menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const open = nav.style.display === "flex";
  nav.style.display = open ? "none" : "flex";
  if (!open) { nav.style.position="absolute"; nav.style.top="65px"; nav.style.left="0"; nav.style.right="0"; nav.style.padding="22px"; nav.style.background="var(--paper)"; nav.style.flexDirection="column"; nav.style.gap="20px"; }
});
updatePrices(); renderCart();
