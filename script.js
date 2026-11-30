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
    "a30": { name: "Shizuoka Ceremonial A — Matcha Powder 30g", price: 999 },
    "aa30": { name: "Shizuoka Ceremonial AA — Matcha Powder 30g", price: 1299 }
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
  if (!configuredPrice(id)) { toast("This product is not available just yet."); return; }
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


/* Matcha Play Lab: drag ingredients or tap them to build a recipe. */
(() => {
  const steps = ["matcha", "water", "whisk", "finish"];
  const state = { drink: "iced", done: [], sweet: false };
  const copy = {
    matcha: { title:"Add your matcha", kicker:"THE FOUNDATION", description:"Start with 4g of matcha in your whisking bowl. That's roughly 2 level teaspoons.", tip:"THE RATIO: 4g matcha + 60ml water makes a smooth, concentrated base.", hint:"DROP 4G MATCHA HERE", feedback:"Nice! 4g is your matcha starting point." },
    water: { title:"Add warm water", kicker:"A LITTLE HYDRATION", description:"Add 60ml of warm (not boiling) water. Around 70–80°C helps keep the flavour smooth.", tip:"THE RATIO: 4g matcha : 60ml water. This concentrated base is ready to whisk.", hint:"ADD 60ML WATER", feedback:"Perfect. Warm water helps the powder dissolve smoothly." },
    whisk: { title:"Whisk it up", kicker:"GET THAT FOAM", description:"Whisk briskly in a W or zig-zag motion until smooth and lightly frothy. No clumps allowed.", tip:"PRO TIP: Sift your matcha first for an even smoother drink.", hint:"WHISK YOUR MATCHA", feedback:"Look at that green goodness. Your matcha base is ready!" },
    finish: { title:"Make it your mood", kicker:"THE GRAND FINALE", description:"Now build your drink. Add ice for an iced matcha or skip it for a cosy warm one, then add 150ml milk. Sweetener is optional.", tip:"YOUR STARTER RATIO: 4g matcha + 60ml water + 150ml milk. Adjust milk to taste.", hint:"FINISH YOUR DRINK", feedback:"You made it! Screenshot-worthy matcha energy." }
  };
  const tray = document.querySelector("#ingredient-tray");
  if (!tray) return;
  const zone = document.querySelector("#drop-zone");
  const title = document.querySelector("#game-title");
  const desc = document.querySelector("#game-description");
  const tip = document.querySelector("#game-tip");
  const kicker = document.querySelector("#game-kicker");
  const hint = document.querySelector("#drop-hint");
  const feedback = document.querySelector("#game-feedback");
  const vessel = document.querySelector("#mix-vessel");
  const progress = document.querySelector("#game-progress-fill");
  const stepLabel = document.querySelector("#game-step-label");
  const summary = document.querySelector("#recipe-summary");
  const buttons = [...document.querySelectorAll(".drink-tab")];

  function current() {
    if (!state.done.includes("matcha")) return "matcha";
    if (!state.done.includes("water")) return "water";
    if (!state.done.includes("whisk")) return "whisk";
    return "finish";
  }
  function render() {
    const step = current(), data = copy[step];
    vessel.classList.toggle("bowl-mode", step !== "finish");
    vessel.classList.toggle("finished-glass", step === "finish");
    vessel.querySelector(".vessel-label").innerHTML = step === "finish" ? "YOUR<br>GLASS" : "WHISK<br>BOWL";
    title.textContent = data.title; kicker.textContent = data.kicker;
    desc.textContent = data.description; tip.textContent = data.tip;
    hint.textContent = data.hint;
    const count = state.done.length;
    stepLabel.textContent = `STEP ${Math.min(count + 1,4)} OF 4`;
    progress.style.width = `${Math.min((count / 4) * 100,100)}%`;
    [...tray.querySelectorAll(".ingredient")].forEach(el => {
      const id = el.dataset.ingredient;
      el.classList.toggle("used", state.done.includes(id));
      el.draggable = !state.done.includes(id);
    });
    const drinkDone = state.done.includes("milk") && (state.drink === "hot" || state.done.includes("ice"));
    summary.textContent = count < 3 ? "YOUR RECIPE: IN THE MAKING" : drinkDone ? `YOUR RECIPE: ${state.drink.toUpperCase()} MATCHA ✳` : "YOUR RECIPE: ALMOST THERE";
    if (count === 3) {
      const required = state.drink === "iced" ? ["ice","milk"] : ["milk"];
      const missing = required.filter(x => !state.done.includes(x));
      hint.textContent = missing.length ? `ADD ${missing[0] === "ice" ? "ICE CUBES" : "150ML MILK"}` : "YOU DID IT!";
      feedback.textContent = missing.length ? (missing[0] === "ice" ? "Iced mood? Add a handful of ice cubes to your glass." : "Add 150ml of your favourite milk.") : "Your matcha is ready. Sweetener is optional — add it if you like!";
    }
  }
  function addIngredient(id) {
    if (state.done.includes(id)) return;
    const step = current();
    const valid = step === "matcha" ? id === "matcha" :
      step === "water" ? id === "water" :
      step === "whisk" ? id === "whisk" :
      (id === "milk" || id === "ice" || id === "sweetener");
    if (!valid) {
      feedback.textContent = "Not quite yet! Follow the highlighted step first ✳";
      return;
    }
    state.done.push(id);
    if (id === "matcha") vessel.classList.add("has-matcha");
    if (id === "water") vessel.classList.add("has-water");
    if (id === "whisk") vessel.classList.add("has-whisk");
    if (id === "ice") vessel.classList.add("has-ice");
    if (id === "milk") vessel.classList.add("has-milk");
    if (id === "sweetener") vessel.classList.add("has-sweetener");
    feedback.textContent = id === "sweetener" ? "A little sweetness, if that's your thing!" : copy[step].feedback;
    render();
    if (id === "whisk") { hint.textContent = state.drink === "iced" ? "NEXT: ICE + MILK" : "NEXT: WARM MILK"; }
  }
  tray.addEventListener("dragstart", e => {
    const item = e.target.closest(".ingredient");
    if (!item || item.classList.contains("used")) return;
    e.dataTransfer.setData("text/plain", item.dataset.ingredient);
  });
  zone.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("drag-over"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
  zone.addEventListener("drop", e => {
    e.preventDefault(); zone.classList.remove("drag-over");
    addIngredient(e.dataTransfer.getData("text/plain"));
  });
  tray.addEventListener("click", e => {
    const item = e.target.closest(".ingredient");
    if (item) addIngredient(item.dataset.ingredient);
  });
  buttons.forEach(btn => btn.addEventListener("click", () => {
    state.drink = btn.dataset.drink;
    buttons.forEach(b => b.classList.toggle("active", b === btn));
    feedback.textContent = state.drink === "iced" ? "Iced matcha selected. We'll finish with ice + milk." : "Warm matcha selected. We'll finish with warm milk — no ice needed.";
    render();
  }));
  document.querySelector("#reset-game").addEventListener("click", () => {
    state.done = []; vessel.className = "mix-vessel bowl-mode";
    feedback.textContent = "Fresh start! Drag the ingredient into the glass — or tap it.";
    render();
  });
  render();
})();
